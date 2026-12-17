#!/bin/sh
# Tüm açılış videolarını üretir (logo/ içinden: sh anim/hepsi.sh). Sunucu 127.0.0.1:4519'da açık olmalı.
set -e
node anim/kaydet.mjs --mode 2d --w 1080 --h 1350 --fps 30 --out anim/cikti/acilis-feed-1080x1350.mp4
node anim/kaydet.mjs --mode 2d --w 1080 --h 1920 --fps 30 --out anim/cikti/acilis-story-1080x1920.mp4
node anim/kaydet.mjs --mode 2d --w 1080 --h 1080 --fps 30 --out anim/cikti/acilis-kare-1080.mp4
node anim/kaydet.mjs --mode 2d --w 1920 --h 1080 --fps 60 --out anim/cikti/acilis-yatay-1920x1080.mp4
node anim/kaydet.mjs --mode 2d --w 1080 --h 1350 --fps 30 --lockup 0 --out anim/cikti/acilis-isaret-1080x1350.mp4
node anim/kaydet.mjs --mode 3d --w 1080 --h 1350 --fps 30 --lockup 0 --out anim/cikti/acilis-3b-1080x1350.mp4
node anim/kaydet.mjs --mode 3d --w 1920 --h 1080 --fps 60 --lockup 0 --out anim/cikti/acilis-3b-1920x1080.mp4
