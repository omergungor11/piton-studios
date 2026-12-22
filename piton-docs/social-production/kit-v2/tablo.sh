#!/bin/sh
# Bir satırın 9 feed karesini 3×3 temas tablosuna dizer: sh tablo.sh satir-05  → satir-05/out/_tablo.jpg (+ _story.jpg)
d=$1/out; set -- $(ls $d/*-s[123].png | sort)
ffmpeg -y -loglevel error $(for f in "$@"; do printf -- "-i %s " $f; done) -filter_complex "xstack=inputs=9:layout=0_0|w0_0|w0+w1_0|0_h0|w0_h0|w0+w1_h0|0_h0+h1|w0_h0+h1|w0+w1_h0+h1,scale=1944:-1" $d/_tablo.jpg
ffmpeg -y -loglevel error $(for f in $(ls $d/*-story.png | sort); do printf -- "-i %s " $f; done) -filter_complex "hstack=inputs=3,scale=1620:-1" $d/_story.jpg
