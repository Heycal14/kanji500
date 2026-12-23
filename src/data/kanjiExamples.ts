export type ContohKata = { kata: string; bacaan: string; arti: string };

// Format per baris: kanji|kata|bacaan|arti
// ponytail: disimpan terpisah agar kanji_n5_n4_500.json tetap bersih; pindah ke JSON jika field contohKata ditambahkan ke sumber.
const ROWS = `
一|一つ|ひとつ|satu buah
二|二月|にがつ|Februari
三|三人|さんにん|tiga orang
四|四月|しがつ|April
五|五分|ごふん|lima menit
六|六時|ろくじ|jam enam
七|七日|なのか|tanggal tujuh
八|八百屋|やおや|toko sayur
九|九月|くがつ|September
十|十日|とおか|tanggal sepuluh
百|三百|さんびゃく|tiga ratus
千|千円|せんえん|seribu yen
万|一万円|いちまんえん|sepuluh ribu yen
円|百円|ひゃくえん|seratus yen
日|日本|にほん|Jepang
月|月曜日|げつようび|hari Senin
火|火曜日|かようび|hari Selasa
水|水曜日|すいようび|hari Rabu
木|木曜日|もくようび|hari Kamis
金|お金|おかね|uang
土|土曜日|どようび|hari Sabtu
曜|曜日|ようび|hari
年|今年|ことし|tahun ini
時|時間|じかん|waktu
分|自分|じぶん|diri sendiri
半|半分|はんぶん|setengah
今|今日|きょう|hari ini
午|午前|ごぜん|pagi (a.m.)
前|名前|なまえ|nama
後|午後|ごご|siang/sore (p.m.)
毎|毎日|まいにち|setiap hari
週|毎週|まいしゅう|setiap minggu
上|上手|じょうず|pandai
下|地下鉄|ちかてつ|kereta bawah tanah
左|左手|ひだりて|tangan kiri
右|右側|みぎがわ|sisi kanan
中|中国|ちゅうごく|Tiongkok
外|外国|がいこく|luar negeri
北|北海道|ほっかいどう|Hokkaido
南|南米|なんべい|Amerika Selatan
東|東京|とうきょう|Tokyo
西|西口|にしぐち|pintu barat
大|大学|だいがく|universitas
小|小学校|しょうがっこう|sekolah dasar
長|校長|こうちょう|kepala sekolah
高|最高|さいこう|terbaik
安|安心|あんしん|tenang, lega
新|新年|しんねん|tahun baru
古|中古|ちゅうこ|barang bekas
人|日本人|にほんじん|orang Jepang
友|友達|ともだち|teman
父|お父さん|おとうさん|ayah (orang lain)
母|お母さん|おかあさん|ibu (orang lain)
男|男の子|おとこのこ|anak laki-laki
女|女性|じょせい|wanita
子|子供|こども|anak-anak
学|学校|がっこう|sekolah
校|高校|こうこう|SMA
先|先生|せんせい|guru
生|学生|がくせい|pelajar
何|何時|なんじ|jam berapa
名|有名|ゆうめい|terkenal
語|英語|えいご|bahasa Inggris
話|電話|でんわ|telepon
聞|新聞|しんぶん|koran
見|見物|けんぶつ|tamasya
読|読書|どくしょ|membaca buku
書|辞書|じしょ|kamus
言|言葉|ことば|kata, bahasa
食|食事|しょくじ|makan, hidangan
飲|飲み物|のみもの|minuman
買|買い物|かいもの|belanja
行|銀行|ぎんこう|bank
来|来年|らいねん|tahun depan
帰|帰国|きこく|pulang ke negara asal
出|出口|でぐち|pintu keluar
入|入学|にゅうがく|masuk sekolah
立|国立|こくりつ|negeri (milik negara)
休|休日|きゅうじつ|hari libur
会|会社|かいしゃ|perusahaan
社|社長|しゃちょう|direktur
店|店員|てんいん|pelayan toko
駅|駅員|えきいん|petugas stasiun
道|水道|すいどう|saluran air
車|自転車|じてんしゃ|sepeda
電|電車|でんしゃ|kereta listrik
気|元気|げんき|sehat, bersemangat
天|天気|てんき|cuaca
雨|大雨|おおあめ|hujan lebat
花|花火|はなび|kembang api
山|富士山|ふじさん|Gunung Fuji
川|川口|かわぐち|muara sungai
空|空港|くうこう|bandara
海|海外|かいがい|luar negeri
白|白鳥|はくちょう|angsa
魚|金魚|きんぎょ|ikan mas koki
肉|鶏肉|とりにく|daging ayam
国|外国人|がいこくじん|orang asing
本|日本語|にほんご|bahasa Jepang
少|少年|しょうねん|anak laki-laki, remaja
多|多分|たぶん|mungkin
早|早朝|そうちょう|pagi buta
遅|遅れる|おくれる|terlambat
明|明日|あした|besok
暗|暗記|あんき|menghafal
強|勉強|べんきょう|belajar
弱|弱点|じゃくてん|kelemahan
悪|悪口|わるぐち|ejekan
良|良い|よい|baik
正|正月|しょうがつ|tahun baru
同|同時|どうじ|bersamaan
違|違う|ちがう|berbeda, salah
不|不便|ふべん|tidak praktis
親|両親|りょうしん|kedua orang tua
兄|兄弟|きょうだい|saudara kandung
弟|弟子|でし|murid
姉|お姉さん|おねえさん|kakak perempuan (orang lain)
妹|姉妹|しまい|saudara perempuan
夫|夫|おっと|suami
妻|妻|つま|istri
私|私立|しりつ|swasta
自|自由|じゆう|bebas
体|体育|たいいく|pendidikan jasmani
頭|頭痛|ずつう|sakit kepala
顔|顔色|かおいろ|raut wajah
目|目的|もくてき|tujuan
耳|耳鼻科|じびか|dokter THT
口|入口|いりぐち|pintu masuk
手|手紙|てがみ|surat
足|足りる|たりる|cukup
心|心配|しんぱい|khawatir
力|努力|どりょく|usaha
声|大声|おおごえ|suara keras
音|音楽|おんがく|musik
楽|楽しい|たのしい|menyenangkan
歌|歌手|かしゅ|penyanyi
写|写真|しゃしん|foto
真|真ん中|まんなか|tepat di tengah
画|画家|がか|pelukis
映|映画|えいが|film
旅|旅行|りょこう|perjalanan wisata
遊|遊ぶ|あそぶ|bermain
歩|散歩|さんぽ|jalan-jalan
走|走者|そうしゃ|pelari
止|中止|ちゅうし|pembatalan
動|動物|どうぶつ|hewan
働|労働|ろうどう|tenaga kerja
仕|仕事|しごと|pekerjaan
事|火事|かじ|kebakaran
業|授業|じゅぎょう|pelajaran
勉|勤勉|きんべん|rajin
答|答え|こたえ|jawaban
題|問題|もんだい|masalah, soal
紙|和紙|わし|kertas Jepang
切|大切|たいせつ|penting, berharga
送|放送|ほうそう|siaran
貸|貸し出し|かしだし|peminjaman
借|借金|しゃっきん|utang
返|返す|かえす|mengembalikan
売|売店|ばいてん|kios
払|払う|はらう|membayar
持|気持ち|きもち|perasaan
待|招待|しょうたい|undangan
取|取る|とる|mengambil
使|大使館|たいしかん|kedutaan besar
作|作文|さくぶん|karangan
建|建物|たてもの|bangunan
住|住所|じゅうしょ|alamat
置|置く|おく|meletakkan
起|起床|きしょう|bangun tidur
寝|寝る|ねる|tidur
死|死亡|しぼう|kematian
活|生活|せいかつ|kehidupan
朝|朝ご飯|あさごはん|sarapan
昼|昼ご飯|ひるごはん|makan siang
晩|今晩|こんばん|malam ini
夜|今夜|こんや|malam ini
春|春休み|はるやすみ|libur musim semi
夏|夏休み|なつやすみ|libur musim panas
秋|秋分|しゅうぶん|ekuinoks musim gugur
冬|冬休み|ふゆやすみ|libur musim dingin
季|季節|きせつ|musim
節|季節|きせつ|musim
風|風呂|ふろ|bak mandi
雪|大雪|おおゆき|salju lebat
雲|雲|くも|awan
星|星|ほし|bintang
光|日光|にっこう|sinar matahari
色|景色|けしき|pemandangan
赤|赤ちゃん|あかちゃん|bayi
青|青年|せいねん|pemuda
黒|黒板|こくばん|papan tulis
緑|緑色|みどりいろ|warna hijau
広|広場|ひろば|alun-alun
狭|狭い|せまい|sempit
遠|遠足|えんそく|darmawisata
近|近所|きんじょ|lingkungan sekitar
重|重要|じゅうよう|penting
軽|軽食|けいしょく|makanan ringan
暑|暑中|しょちゅう|tengah musim panas
寒|寒気|さむけ|menggigil
暖|暖かい|あたたかい|hangat (cuaca)
涼|涼しい|すずしい|sejuk
病|病気|びょうき|penyakit
院|病院|びょういん|rumah sakit
薬|薬局|やっきょく|apotek
医|医者|いしゃ|dokter
者|読者|どくしゃ|pembaca
員|会社員|かいしゃいん|karyawan
客|お客様|おきゃくさま|tamu, pelanggan
主|主人|しゅじん|suami, tuan rumah
家|家族|かぞく|keluarga
所|台所|だいどころ|dapur
場|駐車場|ちゅうしゃじょう|tempat parkir
室|会議室|かいぎしつ|ruang rapat
屋|部屋|へや|kamar
堂|食堂|しょくどう|kantin
館|図書館|としょかん|perpustakaan
図|地図|ちず|peta
銀|銀色|ぎんいろ|warna perak
局|郵便局|ゆうびんきょく|kantor pos
町|町長|ちょうちょう|kepala kota
市|市場|いちば|pasar
村|村長|そんちょう|kepala desa
都|都合|つごう|kondisi, kesempatan
京|京都|きょうと|Kyoto
県|県庁|けんちょう|kantor prefektur
区|区役所|くやくしょ|kantor kecamatan
界|世界|せかい|dunia
世|世話|せわ|perawatan, bantuan
漢|漢字|かんじ|kanji
字|文字|もじ|huruf, aksara
文|文化|ぶんか|budaya
意|意味|いみ|arti, makna
味|趣味|しゅみ|hobi
考|考え|かんがえ|pikiran, ide
知|知人|ちじん|kenalan
思|思い出|おもいで|kenangan
教|教室|きょうしつ|ruang kelas
習|練習|れんしゅう|latihan
研|研修|けんしゅう|pelatihan
究|研究|けんきゅう|penelitian
発|出発|しゅっぱつ|keberangkatan
着|到着|とうちゃく|kedatangan
乗|乗客|じょうきゃく|penumpang
降|降りる|おりる|turun (kendaraan)
運|運動|うんどう|olahraga
転|運転|うんてん|mengemudi
届|届ける|とどける|mengantarkan, melapor
急|急行|きゅうこう|kereta ekspres
危|危ない|あぶない|berbahaya
険|危険|きけん|bahaya
物|荷物|にもつ|barang bawaan
始|開始|かいし|permulaan
終|終点|しゅうてん|pemberhentian terakhir
開|開店|かいてん|buka toko
閉|閉める|しめる|menutup
集|集合|しゅうごう|berkumpul
散|散歩|さんぽ|jalan-jalan
洗|洗濯|せんたく|mencuci pakaian
掃|掃除|そうじ|membersihkan
除|掃除|そうじ|membersihkan
料|料金|りょうきん|tarif
理|料理|りょうり|masakan
飯|ご飯|ごはん|nasi, makan
茶|お茶|おちゃ|teh
酒|お酒|おさけ|minuman keras, sake
牛|牛肉|ぎゅうにく|daging sapi
鳥|焼き鳥|やきとり|sate ayam
犬|子犬|こいぬ|anak anjing
猫|猫|ねこ|kucing
虫|虫|むし|serangga
林|林業|りんぎょう|kehutanan
森|森林|しんりん|hutan
池|電池|でんち|baterai
石|石|いし|batu
鉄|地下鉄|ちかてつ|kereta bawah tanah
油|油|あぶら|minyak
糸|糸|いと|benang
服|洋服|ようふく|pakaian barat
洋|洋食|ようしょく|masakan Barat
和|和食|わしょく|masakan Jepang
品|食品|しょくひん|bahan makanan
機|機械|きかい|mesin
械|機械|きかい|mesin
工|工場|こうじょう|pabrik
元|元日|がんじつ|hari tahun baru
具|道具|どうぐ|alat, perkakas
好|大好き|だいすき|sangat suka
材|材料|ざいりょう|bahan, material
製|製品|せいひん|produk
造|製造|せいぞう|manufaktur, produksi
産|お土産|おみやげ|oleh-oleh
農|農業|のうぎょう|pertanian
漁|漁業|ぎょぎょう|perikanan
介|介護|かいご|perawatan lansia
護|介護|かいご|perawatan lansia
方|方法|ほうほう|metode
設|設備|せつび|fasilitas, peralatan
備|準備|じゅんび|persiapan
整|整理|せいり|merapikan, menyortir
頓|整頓|せいとん|menata rapi (seiton)
潔|清潔|せいけつ|bersih, higienis
躾|躾|しつけ|kedisiplinan, tata krama
礼|失礼|しつれい|permisi, tidak sopan
儀|お辞儀|おじぎ|membungkuk (salam)
挨|挨拶|あいさつ|salam, sapaan
拶|挨拶|あいさつ|salam, sapaan
謝|感謝|かんしゃ|rasa terima kasih
罪|犯罪|はんざい|kejahatan
許|許可|きょか|izin
禁|禁止|きんし|larangan
合|試合|しあい|pertandingan
注|注意|ちゅうい|hati-hati
回|今回|こんかい|kali ini
守|守る|まもる|mematuhi, menjaga
規|規則|きそく|peraturan
則|規則|きそく|peraturan
約|約束|やくそく|janji
束|約束|やくそく|janji
予|予定|よてい|jadwal, rencana
定|予定|よてい|jadwal, rencana
期|期間|きかん|periode, jangka waktu
間|人間|にんげん|manusia
限|期限|きげん|batas waktu
延|延長|えんちょう|perpanjangan
去|去年|きょねん|tahun lalu
欠|欠席|けっせき|absen, tidak hadir
席|出席|しゅっせき|kehadiran
給|給料|きゅうりょう|gaji
以|以上|いじょう|lebih dari
賞|賞与|しょうよ|bonus
与|賞与|しょうよ|bonus
税|税金|ぜいきん|pajak
保|保険|ほけん|asuransi
進|進学|しんがく|melanjutkan sekolah
貯|貯金|ちょきん|tabungan
蓄|貯蓄|ちょちく|simpanan, tabungan
費|生活費|せいかつひ|biaya hidup
領|領収書|りょうしゅうしょ|kuitansi
収|収入|しゅうにゅう|pendapatan
証|証明書|しょうめいしょ|surat keterangan, sertifikat
券|乗車券|じょうしゃけん|tiket kendaraan
滞|滞在|たいざい|tinggal sementara
在|在留|ざいりゅう|tinggal di Jepang
留|留学生|りゅうがくせい|pelajar asing
資|資格|しかく|kualifikasi, syarat
格|合格する|ごうかくする|lulus ujian
申|申請|しんせい|pengajuan, permohonan
請|申請|しんせい|pengajuan, permohonan
説|小説|しょうせつ|novel
済|済む|すむ|selesai
完|完成|かんせい|selesai, rampung
了|完了|かんりょう|selesai sepenuhnya
続|続ける|つづける|melanjutkan
断|断る|ことわる|menolak
賛|賛成|さんせい|setuju
成|成功|せいこう|berhasil, sukses
反|反対|はんたい|berlawanan, menentang
対|反対|はんたい|berlawanan, menentang
比|比べる|くらべる|membandingkan
似|似ている|にている|mirip
代|時代|じだい|zaman
適|適当|てきとう|sesuai, tepat
当|本当|ほんとう|benar, sungguh
然|自然|しぜん|alam, alami
態|状態|じょうたい|keadaan, kondisi
況|状況|じょうきょう|situasi
状|状態|じょうたい|keadaan, kondisi
原|原因|げんいん|penyebab
因|原因|げんいん|penyebab
結|結婚|けっこん|menikah
果|結果|けっか|hasil
積|面積|めんせき|luas wilayah
決|決める|きめる|memutuskan
短|短所|たんしょ|kekurangan
選|選ぶ|えらぶ|memilih
変|変わる|かわる|berubah
化|変化|へんか|perubahan
低|最低|さいてい|terburuk, minimal
功|成功|せいこう|sukses, berhasil
失|失敗|しっぱい|gagal
敗|失敗|しっぱい|gagal
勝|勝つ|かつ|menang
負|負ける|まける|kalah
必|必要|ひつよう|perlu, wajib
要|必要|ひつよう|perlu, penting
地|地震|じしん|gempa bumi
別|別々|べつべつ|terpisah
普|普通|ふつう|biasa, umum
通|交通|こうつう|lalu lintas
連|連絡|れんらく|menghubungi, kontak
絡|連絡|れんらく|menghubungi, kontak
報|報告|ほうこく|laporan
告|報告|ほうこく|laporan
相|相談|そうだん|konsultasi, diskusi
談|相談|そうだん|konsultasi, diskusi
頼|頼む|たのむ|meminta tolong
助|助ける|たすける|menolong
協|協力|きょうりょく|kerja sama
参|参加|さんか|ikut serta
加|参加|さんか|ikut serta
減|減る|へる|berkurang
増|増える|ふえる|bertambah
残|残る|のこる|tersisa
余|余裕|よゆう|kelonggaran, sisa
満|満員|まんいん|penuh sesak
有|有料|ゆうりょう|berbayar
込|申し込む|もうしこむ|mendaftar
混|混む|こむ|ramai, macet
静|静か|しずか|tenang, sepi
騒|騒ぐ|さわぐ|membuat ribut
忙|忙しい|いそがしい|sibuk
暇|暇|ひま|waktu luang
疲|疲れる|つかれる|lelah
痛|痛い|いたい|sakit, nyeri
熱|熱|ねつ|demam, panas
冷|冷たい|つめたい|dingin (benda)
温|温度|おんど|suhu
度|今度|こんど|lain kali
計|時計|とけい|jam
測|測定|そくてい|pengukuran
量|分量|ぶんりょう|takaran, jumlah
質|質問|しつもん|pertanyaan
数|数字|すうじ|angka
番|番号|ばんごう|nomor
号|番号|ばんごう|nomor
第|第一|だいいち|pertama, nomor satu
最|最近|さいきん|akhir-akhir ini
初|初めて|はじめて|pertama kali
次|次|つぎ|berikutnya
順|順番|じゅんばん|urutan, giliran
用|用事|ようじ|urusan
調|調べる|しらべる|memeriksa, mencari tahu
査|検査|けんさ|pemeriksaan, inspeksi
確|確認|かくにん|konfirmasi, memastikan
認|確認|かくにん|konfirmasi, memastikan
覚|覚える|おぼえる|mengingat, menghafal
忘|忘れる|わすれる|melupakan
記|記録|きろく|catatan, rekaman
録|記録|きろく|catatan, rekaman
印|印鑑|いんかん|stempel
押|押す|おす|menekan, mengecap
引|引っ越し|ひっこし|pindah rumah
抜|抜く|ぬく|mencabut
差|差|さ|perbedaan
換|交換|こうかん|penukaran, pertukaran
替|両替|りょうがえ|penukaran uang
昨|昨日|きのう|kemarin
災|災害|さいがい|bencana
害|災害|さいがい|bencana
避|避難|ひなん|evakuasi, mengungsi
難|難しい|むずかしい|sulit
易|容易|ようい|mudah
簡|簡単|かんたん|sederhana, mudah
単|簡単|かんたん|sederhana, mudah
複|複雑|ふくざつ|rumit, kompleks
雑|複雑|ふくざつ|rumit, kompleks
詳|詳しい|くわしい|rinci, detail
細|細い|ほそい|tipis, ramping
太|太陽|たいよう|matahari
濃|濃い|こい|pekat, kental
薄|薄い|うすい|tipis, encer
固|固い|かたい|keras, padat
軟|柔軟|じゅうなん|lentur, lunak
乾|乾く|かわく|kering
湿|湿度|しつど|kelembapan
夢|夢|ゆめ|mimpi, cita-cita
島|島|しま|pulau
様|お客様|おきゃくさま|tamu, pelanggan
塩|塩|しお|garam
船|船|ふね|kapal
絵|絵|え|gambar, lukisan
式|結婚式|けっこんしき|pesta pernikahan
米|お米|おこめ|beras
袋|袋|ふくろ|kantong
畑|畑|はたけ|ladang, kebun
髪|髪の毛|かみのけ|rambut
皮|皮|かわ|kulit
湖|湖|みずうみ|danau
門|正門|せいもん|gerbang utama
`;

export const contohKataMap = new Map<string, ContohKata>(
  ROWS.trim()
    .split("\n")
    .map((line) => {
      const [kanji, kata, bacaan, arti] = line.split("|");
      return [kanji, { kata, bacaan, arti }];
    }),
);
