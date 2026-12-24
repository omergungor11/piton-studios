"""Taslaklarin verisini sitenin kendi dosyalarindan uretir (metin uydurulmaz)."""
import json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
rd = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
m = json.loads(rd('src/messages/tr.json')); s = rd('src/lib/sectors.ts'); w = rd('src/lib/data.ts'); sol = rd('src/lib/solutions.ts')
KISA = {'corporate':'Kurumsal','real-estate':'Emlak','transportation':'Ulaşım ve Transfer','finance':'Finans','e-commerce':'E-Ticaret','restaurant':'Restoran ve Kafe','tourism':'Turizm ve Otel','health':'Sağlık ve Klinik','construction':'İnşaat ve Mimarlık','engineering':'Mühendislik','industry':'Sanayi ve Üretim','education':'Eğitim','beauty':'Güzellik ve Kuaför'}
q = lambda t: re.findall(r'"([^"]+)"', t)
out = []
for slug, works, services in re.findall(r'slug: "([^"]+)",\s+icon: "[^"]+",\s+workSlugs: \[([^\]]*)\],\s+serviceSlugs: \[([^\]]*)\]', s):
    it = m['sectorItems'][slug]; ws = []
    for x in q(works):
        t = re.search(r'slug: "%s",\s+title: "([^"]+)"' % re.escape(x), w)
        if t: ws.append({'slug': x, 'ad': t[1], 'img': os.path.exists(f'{R}/public/v2/images/river/{x}.webp')})
    cz = [m['solutionItems'][a]['title'] for a, b in re.findall(r's\("([^"]+)", "[^"]+", "([^"]+)"', sol) if b == slug]
    out.append({'slug': slug, 'ad': KISA[slug], 'sorun': list(it['painPoints'].values()), 'isler': ws, 'hizmet': q(services), 'cozum': cz})
# Onerilen yeni sektorler: sorun cumleleri TASLAK, onaydan sonra 3 dilde yazilacak.
is_ = lambda x, ad: {'slug': x, 'ad': ad, 'img': os.path.exists(f'{R}/public/v2/images/river/{x}.webp')}
yeni = lambda slug, ad, sorun, isler, hizmet: out.append({'slug': slug, 'ad': ad, 'sorun': sorun, 'isler': isler, 'hizmet': hizmet, 'cozum': [], 'yeni': True})
yeni('insurance','Sigorta',['Teklif isteyen müşteri formu bulamıyor, telefonla ulaşamayınca başka acenteye geçiyor.'],[is_('alp-sigorta','Alp Sigorta')],['web-design','whatsapp-chatbot','automation','erp-crm','seo-geo'])
yeni('logistics','Lojistik ve Filo',['Araç takip verisi var ama kimse okumuyor; güzergâh kontrolü elle, Excel üzerinden yapılıyor.'],[is_('dolmus-kontrol','Dolmuş Kontrol')],['automation','data-engineering','custom-software','web-app'])
yeni('service-companies','Hizmet Firmaları',['Hangi işleri yaptığınız sitede tek tek yazmıyor; müşteri aradığı hizmeti bulamadan çıkıyor.'],[is_('all-pro-cyprus','All Pro Cyprus')],['web-design','whatsapp-chatbot','google-ads','seo-geo'])
yeni('media','Medya ve Yayın',['Yayın sosyal medyada dağınık duruyor; dinleyicinin her gün döneceği tek bir adres yok.'],[is_('radyo-juke','Radyo Juke')],['web-app','web-design','seo-geo','maintenance-support'])
yeni('car-rental','Araç Kiralama',['Araç müsaitliği telefonla soruluyor; mesai dışında gelen talep kayboluyor.'],[],['web-app','web-design','whatsapp-chatbot','google-ads','seo-geo'])
yeni('law','Hukuk Büroları',['Çalışma alanları sitede anlatılmıyor; danışan doğru büroya geldiğinden emin olamıyor.'],[],['web-design','automation','seo-geo','maintenance-support'])
hz = {k: v['title'] for k, v in m['servicesList'].items() if any(k in o['hizmet'] for o in out)}
open(os.path.join(os.path.dirname(__file__), 'veri.js'), 'w', encoding='utf-8').write('const SEKTOR=' + json.dumps(out, ensure_ascii=False) + ';\nconst HIZMET=' + json.dumps(hz, ensure_ascii=False) + ';\n')
print(len(out), 'sektor', len(hz), 'hizmet', sum(len(o['hizmet']) for o in out), 'bag')
for o in out: print(o['ad'], [x['ad'] + ('' if x['img'] else ' (gorsel yok)') for x in o['isler']], o['cozum'])
