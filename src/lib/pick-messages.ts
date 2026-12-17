import type { AbstractIntlMessages } from 'next-intl';

/**
 * İstemciye yalnızca istenen namespace'leri gönderir.
 * `common` isteyen her sayfa site kabuğunu (components/v2) render eder; kabuğun ve v2 parçalarının metinleri
 * `v2` namespace'inde durduğu için `common` ile birlikte otomatik eklenir (sayfaların NAMESPACES listesi değişmez).
 */
export function pickMessages(
  messages: AbstractIntlMessages,
  namespaces: readonly string[]
): AbstractIntlMessages {
  const result: AbstractIntlMessages = {};
  const wanted = namespaces.includes('common') ? [...namespaces, 'v2'] : namespaces;
  for (const ns of wanted) {
    if (ns in messages) result[ns] = messages[ns] as AbstractIntlMessages[string];
  }
  return result;
}
