export type Kanji = {
  id: number;
  kanji: string;
  onyomi: string; // katakana, pisahkan dengan koma
  kunyomi: string; // hiragana, "." memisahkan okurigana
  romaji: string; // dipakai untuk soal "cara baca"
  arti: string; // pisahkan beberapa arti dengan koma
  contohKata: { kata: string; bacaan: string; arti: string };
  level: "N5" | "N4" | "N3";
};

export const PACK_SIZE = 50;

// Format per baris: kanji|onyomi|kunyomi|romaji|arti|contoh kata|bacaan contoh|arti contoh
// ponytail: format ringkas agar 500 baris tetap mudah diedit; pindah ke kanji.json jika data dikelola tool lain.
const N5 = `
一|イチ, イツ|ひと.つ|ichi, hitotsu|satu|一つ|ひとつ|satu buah
二|ニ|ふた.つ|ni, futatsu|dua|二月|にがつ|Februari
三|サン|み.っつ|san, mittsu|tiga|三人|さんにん|tiga orang
四|シ|よん, よっ.つ|shi, yon, yottsu|empat|四月|しがつ|April
五|ゴ|いつ.つ|go, itsutsu|lima|五分|ごふん|lima menit
六|ロク|むっ.つ|roku, muttsu|enam|六時|ろくじ|jam enam
七|シチ|なな, なな.つ|shichi, nana|tujuh|七日|なのか|tanggal tujuh
八|ハチ|やっ.つ|hachi, yattsu|delapan|八百屋|やおや|toko sayur
九|キュウ, ク|ここの.つ|kyuu, ku, kokonotsu|sembilan|九月|くがつ|September
十|ジュウ|とお|juu, too|sepuluh|十日|とおか|tanggal sepuluh
百|ヒャク||hyaku|seratus|三百|さんびゃく|tiga ratus
千|セン|ち|sen, chi|seribu|千円|せんえん|seribu yen
万|マン, バン||man, ban|sepuluh ribu|一万円|いちまんえん|sepuluh ribu yen
円|エン|まる.い|en, marui|yen, lingkaran|百円|ひゃくえん|seratus yen
日|ニチ, ジツ|ひ, -か|nichi, jitsu, hi, ka|hari, matahari|日本|にほん|Jepang
月|ゲツ, ガツ|つき|getsu, gatsu, tsuki|bulan|月曜日|げつようび|hari Senin
火|カ|ひ|ka, hi|api|火曜日|かようび|hari Selasa
水|スイ|みず|sui, mizu|air|水曜日|すいようび|hari Rabu
木|モク, ボク|き|moku, boku, ki|pohon, kayu|木曜日|もくようび|hari Kamis
金|キン, コン|かね|kin, kon, kane|emas, uang|お金|おかね|uang
土|ド, ト|つち|do, to, tsuchi|tanah|土曜日|どようび|hari Sabtu
人|ジン, ニン|ひと|jin, nin, hito|orang|日本人|にほんじん|orang Jepang
年|ネン|とし|nen, toshi|tahun|今年|ことし|tahun ini
時|ジ|とき|ji, toki|waktu, jam|時間|じかん|waktu
分|ブン, フン|わ.かる, わ.ける|bun, fun, wakaru|menit, bagian, mengerti|自分|じぶん|diri sendiri
山|サン|やま|san, yama|gunung|富士山|ふじさん|Gunung Fuji
川|セン|かわ|sen, kawa|sungai|川口|かわぐち|muara sungai
大|ダイ, タイ|おお.きい|dai, tai, ookii|besar|大学|だいがく|universitas
小|ショウ|ちい.さい, こ|shou, chiisai, ko|kecil|小学校|しょうがっこう|sekolah dasar
中|チュウ|なか|chuu, naka|tengah, dalam|中国|ちゅうごく|Tiongkok
上|ジョウ|うえ, あ.がる|jou, ue, agaru|atas, naik|上手|じょうず|pandai
下|カ, ゲ|した, さ.がる, くだ.さる|ka, ge, shita, sagaru|bawah, turun|地下鉄|ちかてつ|kereta bawah tanah
左|サ|ひだり|sa, hidari|kiri|左手|ひだりて|tangan kiri
右|ウ, ユウ|みぎ|u, yuu, migi|kanan|右側|みぎがわ|sisi kanan
前|ゼン|まえ|zen, mae|depan, sebelum|名前|なまえ|nama
後|ゴ, コウ|うし.ろ, あと, のち|go, kou, ushiro, ato|belakang, sesudah|午後|ごご|siang/sore (p.m.)
午|ゴ||go|tengah hari|午前|ごぜん|pagi (a.m.)
今|コン, キン|いま|kon, ima|sekarang|今日|きょう|hari ini
先|セン|さき|sen, saki|dahulu, ujung|先生|せんせい|guru
生|セイ, ショウ|い.きる, う.まれる, なま|sei, shou, ikiru, umareru, nama|hidup, lahir, mentah|学生|がくせい|pelajar
学|ガク|まな.ぶ|gaku, manabu|belajar, ilmu|学校|がっこう|sekolah
校|コウ||kou|sekolah|高校|こうこう|SMA
本|ホン|もと|hon, moto|buku, asal|日本語|にほんご|bahasa Jepang
何|カ|なに, なん|ka, nani, nan|apa|何時|なんじ|jam berapa
週|シュウ||shuu|minggu (pekan)|毎週|まいしゅう|setiap minggu
毎|マイ|ごと|mai, goto|setiap|毎日|まいにち|setiap hari
半|ハン|なか.ば|han, nakaba|setengah|半分|はんぶん|setengah
間|カン, ケン|あいだ, ま|kan, ken, aida, ma|antara, jarak|人間|にんげん|manusia
東|トウ|ひがし|tou, higashi|timur|東京|とうきょう|Tokyo
西|セイ, サイ|にし|sei, sai, nishi|barat|西口|にしぐち|pintu barat
南|ナン|みなみ|nan, minami|selatan|南米|なんべい|Amerika Selatan
北|ホク|きた|hoku, kita|utara|北海道|ほっかいどう|Hokkaido
外|ガイ, ゲ|そと, ほか|gai, ge, soto, hoka|luar|外国|がいこく|luar negeri
国|コク|くに|koku, kuni|negara|外国人|がいこくじん|orang asing
父|フ|ちち|fu, chichi|ayah|お父さん|おとうさん|ayah (orang lain)
母|ボ|はは|bo, haha|ibu|お母さん|おかあさん|ibu (orang lain)
子|シ, ス|こ|shi, su, ko|anak|子供|こども|anak-anak
男|ダン, ナン|おとこ|dan, nan, otoko|laki-laki|男の子|おとこのこ|anak laki-laki
女|ジョ, ニョ|おんな|jo, nyo, onna|perempuan|女性|じょせい|wanita
友|ユウ|とも|yuu, tomo|teman|友達|ともだち|teman
名|メイ, ミョウ|な|mei, myou, na|nama, terkenal|有名|ゆうめい|terkenal
目|モク|め|moku, me|mata|目的|もくてき|tujuan
口|コウ|くち|kou, kuchi|mulut|入口|いりぐち|pintu masuk
耳|ジ|みみ|ji, mimi|telinga|耳鼻科|じびか|dokter THT
手|シュ|て|shu, te|tangan|手紙|てがみ|surat
足|ソク|あし, た.りる|soku, ashi, tariru|kaki, cukup|足りる|たりる|cukup
見|ケン|み.る|ken, miru|melihat|見物|けんぶつ|tamasya
行|コウ, ギョウ|い.く, おこな.う|kou, gyou, iku, okonau|pergi, melakukan|銀行|ぎんこう|bank
来|ライ|く.る|rai, kuru|datang|来年|らいねん|tahun depan
出|シュツ|で.る, だ.す|shutsu, deru, dasu|keluar|出口|でぐち|pintu keluar
入|ニュウ|はい.る, い.れる|nyuu, hairu, ireru|masuk|入学|にゅうがく|masuk sekolah
休|キュウ|やす.む|kyuu, yasumu|istirahat, libur|休日|きゅうじつ|hari libur
食|ショク|た.べる|shoku, taberu|makan|食事|しょくじ|makan, hidangan
飲|イン|の.む|in, nomu|minum|飲み物|のみもの|minuman
言|ゲン, ゴン|い.う, こと|gen, gon, iu, koto|berkata|言葉|ことば|kata, bahasa
話|ワ|はな.す, はなし|wa, hanasu, hanashi|bicara, cerita|電話|でんわ|telepon
語|ゴ|かた.る|go, kataru|bahasa, kata|英語|えいご|bahasa Inggris
読|ドク|よ.む|doku, yomu|membaca|読書|どくしょ|membaca buku
書|ショ|か.く|sho, kaku|menulis|辞書|じしょ|kamus
聞|ブン, モン|き.く|bun, mon, kiku|mendengar, bertanya|新聞|しんぶん|koran
買|バイ|か.う|bai, kau|membeli|買い物|かいもの|belanja
立|リツ|た.つ|ritsu, tatsu|berdiri|国立|こくりつ|negeri (milik negara)
会|カイ|あ.う|kai, au|bertemu|会社|かいしゃ|perusahaan
社|シャ|やしろ|sha, yashiro|perusahaan, kuil|社長|しゃちょう|direktur
長|チョウ|なが.い|chou, nagai|panjang, kepala|校長|こうちょう|kepala sekolah
高|コウ|たか.い|kou, takai|tinggi, mahal|最高|さいこう|terbaik
安|アン|やす.い|an, yasui|murah, aman|安心|あんしん|tenang, lega
新|シン|あたら.しい|shin, atarashii|baru|新年|しんねん|tahun baru
古|コ|ふる.い|ko, furui|lama, tua (benda)|中古|ちゅうこ|barang bekas
多|タ|おお.い|ta, ooi|banyak|多分|たぶん|mungkin
少|ショウ|すく.ない, すこ.し|shou, sukunai, sukoshi|sedikit|少年|しょうねん|anak laki-laki, remaja
白|ハク|しろ, しろ.い|haku, shiro, shiroi|putih|白鳥|はくちょう|angsa
天|テン|あめ|ten, ame|langit, surga|天気|てんき|cuaca
気|キ, ケ||ki, ke|semangat, udara, perasaan|元気|げんき|sehat, bersemangat
雨|ウ|あめ|u, ame|hujan|大雨|おおあめ|hujan lebat
電|デン||den|listrik|電車|でんしゃ|kereta listrik
車|シャ|くるま|sha, kuruma|mobil, kendaraan|自転車|じてんしゃ|sepeda
駅|エキ||eki|stasiun|駅員|えきいん|petugas stasiun
道|ドウ|みち|dou, michi|jalan|水道|すいどう|saluran air
店|テン|みせ|ten, mise|toko|店員|てんいん|pelayan toko
花|カ|はな|ka, hana|bunga|花火|はなび|kembang api
魚|ギョ|さかな, うお|gyo, sakana, uo|ikan|金魚|きんぎょ|ikan mas koki
空|クウ|そら, あ.く, から|kuu, sora, aku, kara|langit, kosong|空港|くうこう|bandara
元|ゲン, ガン|もと|gen, gan, moto|asal, awal|元日|がんじつ|hari tahun baru
`;

const N4 = `
悪|アク|わる.い|aku, warui|buruk, jahat|悪口|わるぐち|ejekan
暗|アン|くら.い|an, kurai|gelap|暗記|あんき|menghafal
医|イ||i|dokter, pengobatan|医者|いしゃ|dokter
意|イ||i|makna, pikiran|意味|いみ|arti, makna
以|イ||i|dengan, sejak|以上|いじょう|lebih dari
引|イン|ひ.く|in, hiku|menarik|引っ越し|ひっこし|pindah rumah
院|イン||in|lembaga, institusi|病院|びょういん|rumah sakit
員|イン||in|anggota|会社員|かいしゃいん|karyawan
運|ウン|はこ.ぶ|un, hakobu|membawa, nasib|運動|うんどう|olahraga
英|エイ||ei|Inggris, unggul|英会話|えいかいわ|percakapan bahasa Inggris
映|エイ|うつ.す, うつ.る|ei, utsusu, utsuru|memantulkan, proyeksi|映画|えいが|film
遠|エン|とお.い|en, tooi|jauh|遠足|えんそく|darmawisata
屋|オク|や|oku, ya|atap, toko|部屋|へや|kamar
音|オン|おと, ね|on, oto, ne|suara, bunyi|音楽|おんがく|musik
歌|カ|うた, うた.う|ka, uta, utau|lagu, bernyanyi|歌手|かしゅ|penyanyi
夏|カ|なつ|ka, natsu|musim panas|夏休み|なつやすみ|libur musim panas
家|カ, ケ|いえ, うち|ka, ke, ie, uchi|rumah, keluarga|家族|かぞく|keluarga
画|ガ, カク||ga, kaku|gambar, goresan|画家|がか|pelukis
海|カイ|うみ|kai, umi|laut|海外|かいがい|luar negeri
回|カイ|まわ.る|kai, mawaru|kali, berputar|今回|こんかい|kali ini
開|カイ|ひら.く, あ.ける|kai, hiraku, akeru|membuka|開店|かいてん|buka toko
界|カイ||kai|dunia, batas|世界|せかい|dunia
楽|ガク, ラク|たの.しい|gaku, raku, tanoshii|senang, musik, mudah|楽しい|たのしい|menyenangkan
館|カン|やかた|kan, yakata|gedung|図書館|としょかん|perpustakaan
漢|カン||kan|Tiongkok (Han)|漢字|かんじ|kanji
寒|カン|さむ.い|kan, samui|dingin (cuaca)|寒気|さむけ|menggigil
顔|ガン|かお|gan, kao|wajah|顔色|かおいろ|raut wajah
帰|キ|かえ.る|ki, kaeru|pulang|帰国|きこく|pulang ke negara asal
起|キ|お.きる, お.こす|ki, okiru, okosu|bangun|起床|きしょう|bangun tidur
究|キュウ|きわ.める|kyuu, kiwameru|meneliti|研究|けんきゅう|penelitian
急|キュウ|いそ.ぐ|kyuu, isogu|cepat, buru-buru|急行|きゅうこう|kereta ekspres
牛|ギュウ|うし|gyuu, ushi|sapi|牛肉|ぎゅうにく|daging sapi
去|キョ, コ|さ.る|kyo, ko, saru|pergi, lampau|去年|きょねん|tahun lalu
強|キョウ, ゴウ|つよ.い|kyou, gou, tsuyoi|kuat|勉強|べんきょう|belajar
教|キョウ|おし.える|kyou, oshieru|mengajar|教室|きょうしつ|ruang kelas
京|キョウ, ケイ||kyou, kei|ibu kota|京都|きょうと|Kyoto
業|ギョウ|わざ|gyou, waza|pekerjaan, industri|授業|じゅぎょう|pelajaran
近|キン|ちか.い|kin, chikai|dekat|近所|きんじょ|lingkungan sekitar
銀|ギン||gin|perak|銀色|ぎんいろ|warna perak
区|ク||ku|distrik|区役所|くやくしょ|kantor kecamatan
計|ケイ|はか.る|kei, hakaru|mengukur|時計|とけい|jam
兄|ケイ, キョウ|あに|kei, kyou, ani|kakak laki-laki|兄弟|きょうだい|saudara kandung
軽|ケイ|かる.い|kei, karui|ringan|軽食|けいしょく|makanan ringan
犬|ケン|いぬ|ken, inu|anjing|子犬|こいぬ|anak anjing
研|ケン|と.ぐ|ken, togu|mengasah, meneliti|研修|けんしゅう|pelatihan
県|ケン||ken|prefektur|県庁|けんちょう|kantor prefektur
建|ケン|た.てる|ken, tateru|membangun|建物|たてもの|bangunan
験|ケン||ken|uji, pengalaman|試験|しけん|ujian
工|コウ, ク||kou, ku|kerajinan, teknik|工場|こうじょう|pabrik
広|コウ|ひろ.い|kou, hiroi|luas|広場|ひろば|alun-alun
考|コウ|かんが.える|kou, kangaeru|berpikir|考え|かんがえ|pikiran, ide
光|コウ|ひかり, ひか.る|kou, hikari, hikaru|cahaya, bersinar|日光|にっこう|sinar matahari
好|コウ|す.き, この.む|kou, suki, konomu|suka|大好き|だいすき|sangat suka
合|ゴウ, ガッ|あ.う|gou, au|cocok, gabung|試合|しあい|pertandingan
黒|コク|くろ, くろ.い|koku, kuro, kuroi|hitam|黒板|こくばん|papan tulis
菜|サイ|な|sai, na|sayur|野菜|やさい|sayuran
作|サク, サ|つく.る|saku, sa, tsukuru|membuat|作文|さくぶん|karangan
産|サン|う.む|san, umu|melahirkan, produksi|お土産|おみやげ|oleh-oleh
紙|シ|かみ|shi, kami|kertas|和紙|わし|kertas Jepang
思|シ|おも.う|shi, omou|berpikir, merasa|思い出|おもいで|kenangan
姉|シ|あね|shi, ane|kakak perempuan|お姉さん|おねえさん|kakak perempuan (orang lain)
止|シ|と.まる, と.める|shi, tomaru, tomeru|berhenti|中止|ちゅうし|pembatalan
市|シ|いち|shi, ichi|kota, pasar|市場|いちば|pasar
仕|シ, ジ|つか.える|shi, ji, tsukaeru|melayani|仕事|しごと|pekerjaan
死|シ|し.ぬ|shi, shinu|mati|死亡|しぼう|kematian
使|シ|つか.う|shi, tsukau|menggunakan|大使館|たいしかん|kedutaan besar
始|シ|はじ.める, はじ.まる|shi, hajimeru, hajimaru|memulai|開始|かいし|permulaan
試|シ|ため.す, こころ.みる|shi, tamesu, kokoromiru|mencoba, ujian|試食|ししょく|mencicipi
私|シ|わたし, わたくし|shi, watashi, watakushi|saya, pribadi|私立|しりつ|swasta
字|ジ|あざ|ji, aza|huruf|文字|もじ|huruf, aksara
自|ジ, シ|みずか.ら|ji, shi, mizukara|diri sendiri|自由|じゆう|bebas
事|ジ|こと|ji, koto|hal, urusan|火事|かじ|kebakaran
持|ジ|も.つ|ji, motsu|memegang, membawa|気持ち|きもち|perasaan
室|シツ|むろ|shitsu, muro|ruangan|会議室|かいぎしつ|ruang rapat
質|シツ, シチ||shitsu, shichi|kualitas|質問|しつもん|pertanyaan
写|シャ|うつ.す|sha, utsusu|menyalin, memotret|写真|しゃしん|foto
者|シャ|もの|sha, mono|orang|読者|どくしゃ|pembaca
借|シャク|か.りる|shaku, kariru|meminjam|借金|しゃっきん|utang
弱|ジャク|よわ.い|jaku, yowai|lemah|弱点|じゃくてん|kelemahan
首|シュ|くび|shu, kubi|leher|首都|しゅと|ibu kota negara
主|シュ|ぬし, おも|shu, nushi, omo|utama, tuan|主人|しゅじん|suami, tuan rumah
秋|シュウ|あき|shuu, aki|musim gugur|秋分|しゅうぶん|ekuinoks musim gugur
集|シュウ|あつ.める, あつ.まる|shuu, atsumeru, atsumaru|mengumpulkan|集合|しゅうごう|berkumpul
習|シュウ|なら.う|shuu, narau|mempelajari|練習|れんしゅう|latihan
終|シュウ|お.わる|shuu, owaru|selesai|終点|しゅうてん|pemberhentian terakhir
住|ジュウ|す.む|juu, sumu|tinggal|住所|じゅうしょ|alamat
重|ジュウ, チョウ|おも.い, かさ.ねる|juu, chou, omoi, kasaneru|berat, tumpuk|重要|じゅうよう|penting
春|シュン|はる|shun, haru|musim semi|春休み|はるやすみ|libur musim semi
所|ショ|ところ|sho, tokoro|tempat|台所|だいどころ|dapur
暑|ショ|あつ.い|sho, atsui|panas (cuaca)|暑中|しょちゅう|tengah musim panas
場|ジョウ|ば|jou, ba|lokasi, arena|駐車場|ちゅうしゃじょう|tempat parkir
乗|ジョウ|の.る|jou, noru|naik (kendaraan)|乗客|じょうきゃく|penumpang
色|ショク, シキ|いろ|shoku, shiki, iro|warna|景色|けしき|pemandangan
森|シン|もり|shin, mori|hutan|森林|しんりん|hutan
心|シン|こころ|shin, kokoro|hati|心配|しんぱい|khawatir
親|シン|おや, した.しい|shin, oya, shitashii|orang tua, akrab|両親|りょうしん|kedua orang tua
真|シン|ま|shin, ma|benar, asli|真ん中|まんなか|tepat di tengah
進|シン|すす.む|shin, susumu|maju|進学|しんがく|melanjutkan sekolah
図|ズ, ト|はか.る|zu, to, hakaru|gambar, peta|地図|ちず|peta
青|セイ|あお, あお.い|sei, ao, aoi|biru|青年|せいねん|pemuda
正|セイ, ショウ|ただ.しい|sei, shou, tadashii|benar|正月|しょうがつ|tahun baru
声|セイ|こえ|sei, koe|suara (manusia)|大声|おおごえ|suara keras
世|セイ, セ|よ|sei, se, yo|dunia, generasi|世話|せわ|perawatan, bantuan
赤|セキ|あか, あか.い|seki, aka, akai|merah|赤ちゃん|あかちゃん|bayi
夕|セキ|ゆう|seki, yuu|petang|夕方|ゆうがた|sore hari
切|セツ|き.る|setsu, kiru|memotong|大切|たいせつ|penting, berharga
説|セツ|と.く|setsu, toku|menjelaskan|小説|しょうせつ|novel
洗|セン|あら.う|sen, arau|mencuci|洗濯|せんたく|mencuci pakaian
早|ソウ|はや.い|sou, hayai|cepat, awal|早朝|そうちょう|pagi buta
走|ソウ|はし.る|sou, hashiru|berlari|走者|そうしゃ|pelari
送|ソウ|おく.る|sou, okuru|mengirim|放送|ほうそう|siaran
族|ゾク||zoku|suku, keluarga|民族|みんぞく|bangsa, etnis
村|ソン|むら|son, mura|desa|村長|そんちょう|kepala desa
体|タイ|からだ|tai, karada|tubuh|体育|たいいく|pendidikan jasmani
太|タイ, タ|ふと.い|tai, ta, futoi|gemuk, tebal|太陽|たいよう|matahari
待|タイ|ま.つ|tai, matsu|menunggu|招待|しょうたい|undangan
貸|タイ|か.す|tai, kasu|meminjamkan|貸し出し|かしだし|peminjaman
台|ダイ, タイ||dai, tai|alas, unit kendaraan|台風|たいふう|topan
代|ダイ, タイ|か.わる, よ|dai, tai, kawaru|zaman, ganti, biaya|時代|じだい|zaman
題|ダイ||dai|judul, topik|問題|もんだい|masalah, soal
短|タン|みじか.い|tan, mijikai|pendek|短所|たんしょ|kekurangan
知|チ|し.る|chi, shiru|mengetahui|知人|ちじん|kenalan
地|チ, ジ||chi, ji|tanah, bumi|地震|じしん|gempa bumi
池|チ|いけ|chi, ike|kolam|電池|でんち|baterai
茶|チャ, サ||cha, sa|teh|お茶|おちゃ|teh
着|チャク|き.る, つ.く|chaku, kiru, tsuku|memakai, tiba|到着|とうちゃく|kedatangan
昼|チュウ|ひる|chuu, hiru|siang|昼ご飯|ひるごはん|makan siang
注|チュウ|そそ.ぐ|chuu, sosogu|menuang, perhatian|注意|ちゅうい|hati-hati
町|チョウ|まち|chou, machi|kota kecil|町長|ちょうちょう|kepala kota
鳥|チョウ|とり|chou, tori|burung|焼き鳥|やきとり|sate ayam
朝|チョウ|あさ|chou, asa|pagi|朝ご飯|あさごはん|sarapan
通|ツウ|とお.る, かよ.う|tsuu, tooru, kayou|lewat, pulang-pergi|交通|こうつう|lalu lintas
弟|ダイ, テイ|おとうと|dai, tei, otouto|adik laki-laki|弟子|でし|murid
低|テイ|ひく.い|tei, hikui|rendah|最低|さいてい|terburuk, minimal
転|テン|ころ.ぶ|ten, korobu|berguling, jatuh|運転|うんてん|mengemudi
田|デン|た|den, ta|sawah|田舎|いなか|desa, kampung
都|ト, ツ|みやこ|to, tsu, miyako|ibu kota, kota besar|都合|つごう|kondisi, kesempatan
度|ド|たび|do, tabi|derajat, kali|今度|こんど|lain kali
答|トウ|こた.える|tou, kotaeru|menjawab|答え|こたえ|jawaban
冬|トウ|ふゆ|tou, fuyu|musim dingin|冬休み|ふゆやすみ|libur musim dingin
頭|トウ, ズ|あたま|tou, zu, atama|kepala|頭痛|ずつう|sakit kepala
同|ドウ|おな.じ|dou, onaji|sama|同時|どうじ|bersamaan
動|ドウ|うご.く|dou, ugoku|bergerak|動物|どうぶつ|hewan
堂|ドウ||dou|aula|食堂|しょくどう|kantin
働|ドウ|はたら.く|dou, hataraku|bekerja|労働|ろうどう|tenaga kerja
特|トク||toku|khusus|特別|とくべつ|istimewa
肉|ニク||niku|daging|鶏肉|とりにく|daging ayam
売|バイ|う.る|bai, uru|menjual|売店|ばいてん|kios
発|ハツ, ホツ||hatsu, hotsu|berangkat, keluar|出発|しゅっぱつ|keberangkatan
飯|ハン|めし|han, meshi|nasi, makanan|ご飯|ごはん|nasi, makan
病|ビョウ|やまい|byou, yamai|sakit|病気|びょうき|penyakit
品|ヒン|しな|hin, shina|barang|食品|しょくひん|bahan makanan
不|フ, ブ||fu, bu|tidak|不便|ふべん|tidak praktis
風|フウ, フ|かぜ|fuu, fu, kaze|angin, gaya|風呂|ふろ|bak mandi
服|フク||fuku|pakaian|洋服|ようふく|pakaian barat
物|ブツ, モツ|もの|butsu, motsu, mono|benda|荷物|にもつ|barang bawaan
文|ブン, モン|ふみ|bun, mon, fumi|tulisan, kalimat|文化|ぶんか|budaya
別|ベツ|わか.れる|betsu, wakareru|berpisah, lain|別々|べつべつ|terpisah
勉|ベン||ben|berusaha keras|勤勉|きんべん|rajin
歩|ホ, ブ|ある.く|ho, bu, aruku|berjalan|散歩|さんぽ|jalan-jalan
方|ホウ|かた|hou, kata|arah, cara|方法|ほうほう|metode
妹|マイ|いもうと|mai, imouto|adik perempuan|姉妹|しまい|saudara perempuan
味|ミ|あじ|mi, aji|rasa|趣味|しゅみ|hobi
民|ミン|たみ|min, tami|rakyat|国民|こくみん|warga negara
明|メイ, ミョウ|あか.るい, あ.ける|mei, myou, akarui, akeru|terang|明日|あした|besok
門|モン|かど|mon, kado|gerbang|専門|せんもん|keahlian
問|モン|と.う|mon, tou|bertanya|問い|とい|pertanyaan
夜|ヤ|よる, よ|ya, yoru, yo|malam|今夜|こんや|malam ini
野|ヤ|の|ya, no|padang, lapangan|野球|やきゅう|bisbol
薬|ヤク|くすり|yaku, kusuri|obat|薬局|やっきょく|apotek
有|ユウ, ウ|あ.る|yuu, u, aru|ada, memiliki|有料|ゆうりょう|berbayar
曜|ヨウ||you|hari dalam pekan|曜日|ようび|hari
用|ヨウ|もち.いる|you, mochiiru|keperluan, memakai|用事|ようじ|urusan
洋|ヨウ||you|samudra, Barat|洋食|ようしょく|masakan Barat
理|リ||ri|logika, alasan|料理|りょうり|masakan
旅|リョ|たび|ryo, tabi|perjalanan|旅行|りょこう|perjalanan wisata
料|リョウ||ryou|bahan, biaya|料金|りょうきん|tarif
力|リョク, リキ|ちから|ryoku, riki, chikara|tenaga, kekuatan|努力|どりょく|usaha
林|リン|はやし|rin, hayashi|hutan kecil|林業|りんぎょう|kehutanan
便|ベン, ビン|たよ.り|ben, bin, tayori|praktis, pos|便利|べんり|praktis
公|コウ|おおやけ|kou, ooyake|umum, publik|公園|こうえん|taman umum
園|エン|その|en, sono|taman, kebun|動物園|どうぶつえん|kebun binatang
`;

const N3 = `
政|セイ, ショウ|まつりごと|sei, shou, matsurigoto|politik, pemerintahan|政治|せいじ|politik
議|ギ||gi|diskusi, musyawarah|会議|かいぎ|rapat
連|レン|つ.れる|ren, tsureru|membawa (orang), berturut|連絡|れんらく|menghubungi
対|タイ, ツイ||tai, tsui|lawan, terhadap|反対|はんたい|menentang
部|ブ||bu|bagian|部長|ぶちょう|kepala bagian
内|ナイ|うち|nai, uchi|bagian dalam|案内|あんない|pemanduan
相|ソウ, ショウ|あい|sou, shou, ai|saling, rekan|相談|そうだん|konsultasi
定|テイ, ジョウ|さだ.める|tei, jou, sadameru|menetapkan|予定|よてい|rencana
選|セン|えら.ぶ|sen, erabu|memilih|選手|せんしゅ|atlet
米|ベイ, マイ|こめ|bei, mai, kome|beras, Amerika|米国|べいこく|Amerika Serikat
実|ジツ|み, みの.る|jitsu, mi, minoru|nyata, buah|実は|じつは|sebenarnya
関|カン|せき|kan, seki|hubungan, gerbang|関係|かんけい|hubungan
決|ケツ|き.める|ketsu, kimeru|memutuskan|決定|けってい|keputusan
全|ゼン|まった.く, すべ.て|zen, mattaku, subete|semua|全部|ぜんぶ|semuanya
表|ヒョウ|おもて, あらわ.す|hyou, omote, arawasu|permukaan, tabel, menyatakan|発表|はっぴょう|presentasi
戦|セン|たたか.う|sen, tatakau|perang, bertarung|戦争|せんそう|perang
経|ケイ|へ.る|kei, heru|melalui, mengelola|経済|けいざい|ekonomi
最|サイ|もっと.も|sai, mottomo|paling|最近|さいきん|akhir-akhir ini
現|ゲン|あらわ.れる|gen, arawareru|muncul, sekarang|現在|げんざい|saat ini
調|チョウ|しら.べる|chou, shiraberu|menyelidiki, nada|調子|ちょうし|kondisi
化|カ, ケ|ば.ける|ka, ke, bakeru|berubah wujud|化学|かがく|kimia
当|トウ|あ.たる|tou, ataru|tepat, kena|本当|ほんとう|sungguh
約|ヤク||yaku|janji, kira-kira|約束|やくそく|janji
法|ホウ||hou|hukum, cara|文法|ぶんぽう|tata bahasa
性|セイ, ショウ||sei, shou|sifat, jenis kelamin|性格|せいかく|kepribadian
要|ヨウ|い.る|you, iru|perlu, penting|必要|ひつよう|perlu
雪|セツ|ゆき|setsu, yuki|salju|大雪|おおゆき|salju lebat
治|ジ, チ|なお.す, おさ.める|ji, chi, naosu, osameru|memerintah, menyembuhkan|治療|ちりょう|pengobatan
務|ム|つと.める|mu, tsutomeru|tugas|事務所|じむしょ|kantor
成|セイ|な.る|sei, naru|menjadi|成功|せいこう|sukses
期|キ, ゴ||ki, go|periode|期間|きかん|jangka waktu
取|シュ|と.る|shu, toru|mengambil|取材|しゅざい|liputan
和|ワ|やわ.らぐ|wa, yawaragu|damai, Jepang|平和|へいわ|perdamaian
機|キ|はた|ki, hata|mesin, kesempatan|飛行機|ひこうき|pesawat
平|ヘイ, ビョウ|たい.ら, ひら|hei, byou, taira, hira|datar, tenteram|平日|へいじつ|hari kerja
加|カ|くわ.える|ka, kuwaeru|menambah|参加|さんか|ikut serta
受|ジュ|う.ける|ju, ukeru|menerima|受付|うけつけ|resepsionis
続|ゾク|つづ.く|zoku, tsuzuku|berlanjut|手続き|てつづき|prosedur
数|スウ|かず, かぞ.える|suu, kazu, kazoeru|angka, menghitung|数学|すうがく|matematika
記|キ|しる.す|ki, shirusu|mencatat|日記|にっき|buku harian
初|ショ|はじ.め, はつ|sho, hajime, hatsu|pertama, awal mula|最初|さいしょ|pertama kali
指|シ|ゆび, さ.す|shi, yubi, sasu|jari, menunjuk|指輪|ゆびわ|cincin
寝|シン|ね.る|shin, neru|tidur|昼寝|ひるね|tidur siang
支|シ|ささ.える|shi, sasaeru|menopang, cabang|支店|してん|kantor cabang
点|テン||ten|titik, nilai|点数|てんすう|skor
報|ホウ|むく.いる|hou, mukuiru|laporan, balasan|天気予報|てんきよほう|prakiraan cuaca
晴|セイ|は.れる|sei, hareru|cerah|晴天|せいてん|cuaca cerah
活|カツ||katsu|hidup, aktif|生活|せいかつ|kehidupan
原|ゲン|はら|gen, hara|padang, asal|原因|げんいん|penyebab
共|キョウ|とも|kyou, tomo|bersama|共通|きょうつう|kesamaan
得|トク|え.る|toku, eru|mendapat|得意|とくい|mahir
解|カイ, ゲ|と.く|kai, ge, toku|memecahkan, mengurai|理解|りかい|pemahaman
交|コウ|まじ.わる|kou, majiwaru|bertukar, bergaul|交換|こうかん|pertukaran
資|シ||shi|modal, sumber daya|資料|しりょう|bahan, dokumen
予|ヨ||yo|sebelumnya, pra-|予約|よやく|reservasi
向|コウ|む.く, む.かう|kou, muku, mukau|menghadap|方向|ほうこう|arah
際|サイ|きわ|sai, kiwa|tepi, saat|国際|こくさい|internasional
勝|ショウ|か.つ|shou, katsu|menang|勝利|しょうり|kemenangan
面|メン|おもて, つら|men, omote, tsura|muka, sisi|面白い|おもしろい|menarik, lucu
告|コク|つ.げる|koku, tsugeru|memberitahu|報告|ほうこく|laporan
反|ハン|そ.る|han, soru|anti, berlawanan|反省|はんせい|introspeksi
歯|シ|は|shi, ha|gigi|歯医者|はいしゃ|dokter gigi
認|ニン|みと.める|nin, mitomeru|mengakui|確認|かくにん|konfirmasi
参|サン|まい.る|san, mairu|ikut, datang (sopan)|参考|さんこう|referensi
利|リ|き.く|ri, kiku|keuntungan|利用|りよう|pemakaian
組|ソ|く.む|so, kumu|kelompok, merakit|番組|ばんぐみ|acara TV
信|シン||shin|percaya|信号|しんごう|lampu lalu lintas
在|ザイ|あ.る|zai, aru|berada|存在|そんざい|keberadaan
件|ケン||ken|perkara|事件|じけん|kejadian, kasus
側|ソク|がわ|soku, gawa|sisi|両側|りょうがわ|kedua sisi
任|ニン|まか.せる|nin, makaseru|tugas, mempercayakan|責任|せきにん|tanggung jawab
求|キュウ|もと.める|kyuu, motomeru|meminta, mencari|要求|ようきゅう|tuntutan
次|ジ, シ|つぎ|ji, shi, tsugi|berikutnya|次回|じかい|kali berikutnya
昨|サク||saku|kemarin, yang lalu|昨日|きのう|kemarin
猫|ビョウ|ねこ|byou, neko|kucing|子猫|こねこ|anak kucing
窓|ソウ|まど|sou, mado|jendela|窓口|まどぐち|loket
増|ゾウ|ふ.える, ま.す|zou, fueru, masu|bertambah|増加|ぞうか|peningkatan
係|ケイ|かか.り|kei, kakari|petugas, keterkaitan|係員|かかりいん|petugas
感|カン||kan|perasaan, rasa|感謝|かんしゃ|terima kasih
情|ジョウ|なさ.け|jou, nasake|emosi, keadaan|情報|じょうほう|informasi
忘|ボウ|わす.れる|bou, wasureru|lupa|忘れ物|わすれもの|barang ketinggalan
示|ジ, シ|しめ.す|ji, shi, shimesu|menunjukkan|指示|しじ|instruksi
変|ヘン|か.わる, か.える|hen, kawaru, kaeru|berubah, aneh|大変|たいへん|berat, gawat
打|ダ|う.つ|da, utsu|memukul|打ち合わせ|うちあわせ|rapat persiapan
直|チョク, ジキ|なお.す, ただ.ちに|choku, jiki, naosu|lurus, memperbaiki|正直|しょうじき|jujur
両|リョウ||ryou|kedua|両手|りょうて|kedua tangan
式|シキ||shiki|upacara, rumus|結婚式|けっこんしき|resepsi pernikahan
確|カク|たし.か|kaku, tashika|pasti|確か|たしか|pasti, seingat saya
果|カ|は.たす|ka, hatasu|buah, hasil|結果|けっか|hasil
容|ヨウ||you|isi, wadah|内容|ないよう|isi, konten
必|ヒツ|かなら.ず|hitsu, kanarazu|pasti, harus|必ず|かならず|pasti
熱|ネツ|あつ.い|netsu, atsui|panas (benda), demam|熱心|ねっしん|tekun
歳|サイ, セイ||sai, sei|umur|二十歳|はたち|umur 20 tahun
争|ソウ|あらそ.う|sou, arasou|bersaing|競争|きょうそう|persaingan
談|ダン||dan|percakapan|冗談|じょうだん|lelucon
能|ノウ||nou|kemampuan|可能|かのう|mungkin, bisa
位|イ|くらい|i, kurai|posisi, peringkat|一位|いちい|peringkat pertama
置|チ|お.く|chi, oku|menaruh|位置|いち|letak
流|リュウ|なが.れる|ryuu, nagareru|mengalir|流行|りゅうこう|tren
格|カク||kaku|status, kualifikasi|合格|ごうかく|lulus ujian
船|セン|ふね|sen, fune|kapal|風船|ふうせん|balon
過|カ|す.ぎる|ka, sugiru|lewat, berlebihan|過去|かこ|masa lalu
局|キョク||kyoku|biro, kantor|郵便局|ゆうびんきょく|kantor pos
放|ホウ|はな.す|hou, hanasu|melepaskan|放課後|ほうかご|sepulang sekolah
常|ジョウ|つね|jou, tsune|biasa, selalu|日常|にちじょう|sehari-hari
状|ジョウ||jou|keadaan, surat|状態|じょうたい|kondisi
球|キュウ|たま|kyuu, tama|bola|地球|ちきゅう|bumi
職|ショク||shoku|pekerjaan, jabatan|職業|しょくぎょう|profesi
覚|カク|おぼ.える, さ.める|kaku, oboeru, sameru|ingat, terjaga|目覚まし|めざまし|alarm
供|キョウ, ク|そな.える, とも|kyou, ku, sonaeru, tomo|menyediakan, pengikut|提供|ていきょう|penyediaan
役|ヤク, エキ||yaku, eki|peran, jabatan|役に立つ|やくにたつ|berguna
遊|ユウ|あそ.ぶ|yuu, asobu|bermain|遊園地|ゆうえんち|taman hiburan
割|カツ|わ.る, わり|katsu, waru, wari|membagi, persen|割引|わりびき|diskon
費|ヒ|つい.やす|hi, tsuiyasu|biaya|交通費|こうつうひ|ongkos transportasi
付|フ|つ.ける, つ.く|fu, tsukeru, tsuku|menempel|付近|ふきん|sekitar
由|ユ, ユウ|よし|yu, yuu, yoshi|alasan, asal-usul|理由|りゆう|alasan
難|ナン|むずか.しい|nan, muzukashii|sulit|困難|こんなん|kesulitan
優|ユウ|やさ.しい, すぐ.れる|yuu, yasashii, sugureru|baik hati, unggul|優勝|ゆうしょう|juara
夫|フ, フウ|おっと|fu, fuu, otto|suami|夫婦|ふうふ|suami istri
酒|シュ|さけ|shu, sake|minuman keras, sake|日本酒|にほんしゅ|sake Jepang
断|ダン|ことわ.る|dan, kotowaru|menolak, memutus|横断歩道|おうだんほどう|zebra cross
石|セキ, シャク|いし|seki, shaku, ishi|batu|石油|せきゆ|minyak bumi
違|イ|ちが.う|i, chigau|berbeda, keliru|間違い|まちがい|kesalahan
消|ショウ|け.す, き.える|shou, kesu, kieru|menghapus, padam|消防車|しょうぼうしゃ|mobil pemadam
神|シン, ジン|かみ|shin, jin, kami|dewa, Tuhan|神社|じんじゃ|kuil Shinto
番|バン||ban|nomor urut, giliran|交番|こうばん|pos polisi
結|ケツ|むす.ぶ|ketsu, musubu|mengikat|結婚|けっこん|menikah
静|セイ, ジョウ|しず.か|sei, jou, shizuka|tenang, sepi|静か|しずか|sepi, tenang
備|ビ|そな.える|bi, sonaeru|mempersiapkan|準備|じゅんび|persiapan
宅|タク||taku|kediaman|自宅|じたく|rumah sendiri
泳|エイ|およ.ぐ|ei, oyogu|berenang|水泳|すいえい|renang
配|ハイ|くば.る|hai, kubaru|membagikan|配達|はいたつ|pengantaran
警|ケイ||kei|peringatan, penjagaan|警察|けいさつ|polisi
育|イク|そだ.てる|iku, sodateru|membesarkan|教育|きょういく|pendidikan
席|セキ||seki|tempat duduk|出席|しゅっせき|kehadiran
訪|ホウ|たず.ねる, おとず.れる|hou, tazuneru, otozureru|mengunjungi|訪問|ほうもん|kunjungan
残|ザン|のこ.る|zan, nokoru|tersisa|残念|ざんねん|sayang sekali
想|ソウ, ソ||sou, so|membayangkan|予想|よそう|perkiraan
念|ネン||nen|perhatian, keinginan|記念|きねん|peringatan
助|ジョ|たす.ける|jo, tasukeru|menolong|助手|じょしゅ|asisten
労|ロウ||rou|kerja keras|苦労|くろう|susah payah
例|レイ|たと.える|rei, tatoeru|contoh|例えば|たとえば|misalnya
然|ゼン, ネン||zen, nen|keadaan demikian|自然|しぜん|alam
限|ゲン|かぎ.る|gen, kagiru|batas|期限|きげん|batas waktu
追|ツイ|お.う|tsui, ou|mengejar|追加|ついか|tambahan
商|ショウ|あきな.う|shou, akinau|dagang|商品|しょうひん|barang dagangan
葉|ヨウ|は|you, ha|daun|紅葉|こうよう|daun musim gugur
伝|デン|つた.える|den, tsutaeru|menyampaikan|手伝う|てつだう|membantu
形|ケイ, ギョウ|かたち|kei, gyou, katachi|bentuk|人形|にんぎょう|boneka
景|ケイ||kei|pemandangan|景気|けいき|kondisi ekonomi
落|ラク|お.ちる|raku, ochiru|jatuh|落とし物|おとしもの|barang hilang
退|タイ|しりぞ.く|tai, shirizoku|mundur|退院|たいいん|keluar rumah sakit
負|フ|ま.ける, お.う|fu, makeru, ou|kalah, menanggung|勝負|しょうぶ|pertandingan
渡|ト|わた.る, わた.す|to, wataru, watasu|menyeberang, menyerahkan|渡り鳥|わたりどり|burung migran
失|シツ|うしな.う|shitsu, ushinau|kehilangan|失礼|しつれい|tidak sopan, permisi
差|サ|さ.す|sa, sasu|selisih|差別|さべつ|diskriminasi
末|マツ|すえ|matsu, sue|akhir|週末|しゅうまつ|akhir pekan
守|シュ, ス|まも.る|shu, su, mamoru|melindungi|留守|るす|tidak di rumah
若|ジャク|わか.い|jaku, wakai|muda|若者|わかもの|anak muda
種|シュ|たね|shu, tane|jenis, biji|種類|しゅるい|jenis
美|ビ|うつく.しい|bi, utsukushii|indah|美術館|びじゅつかん|museum seni
命|メイ, ミョウ|いのち|mei, myou, inochi|nyawa, perintah|一生懸命|いっしょうけんめい|sungguh-sungguh
福|フク||fuku|keberuntungan|幸福|こうふく|kebahagiaan
望|ボウ, モウ|のぞ.む|bou, mou, nozomu|harapan|希望|きぼう|harapan
非|ヒ||hi|bukan, salah|非常口|ひじょうぐち|pintu darurat
観|カン||kan|melihat, pandangan|観光|かんこう|wisata
察|サツ||satsu|mengamati|観察|かんさつ|pengamatan
段|ダン||dan|tingkat, anak tangga|階段|かいだん|tangga
横|オウ|よこ|ou, yoko|samping|横浜|よこはま|Yokohama
深|シン|ふか.い|shin, fukai|dalam (kedalaman)|深夜|しんや|larut malam
申|シン|もう.す|shin, mousu|berkata (rendah hati)|申し込み|もうしこみ|pendaftaran
様|ヨウ|さま|you, sama|cara, Tuan/Nyonya|お客様|おきゃくさま|tamu (sopan)
笑|ショウ|わら.う, え.む|shou, warau, emu|tertawa, tersenyum|笑顔|えがお|wajah tersenyum
港|コウ|みなと|kou, minato|pelabuhan|港町|みなとまち|kota pelabuhan
識|シキ||shiki|pengetahuan|知識|ちしき|pengetahuan
呼|コ|よ.ぶ|ko, yobu|memanggil|呼吸|こきゅう|pernapasan
達|タツ||tatsu|mencapai, jamak|上達|じょうたつ|kemajuan
良|リョウ|よ.い|ryou, yoi|baik|不良|ふりょう|nakal, cacat
候|コウ|そうろう|kou, sourou|musim, cuaca|気候|きこう|iklim
程|テイ|ほど|tei, hodo|tingkat, kira-kira|日程|にってい|jadwal
満|マン|み.ちる|man, michiru|penuh|満員|まんいん|penuh sesak
敗|ハイ|やぶ.れる|hai, yabureru|kalah, gagal|失敗|しっぱい|kegagalan
値|チ|ね, あたい|chi, ne, atai|harga, nilai|値段|ねだん|harga
突|トツ|つ.く|totsu, tsuku|menusuk, tiba-tiba|突然|とつぜん|tiba-tiba
路|ロ|じ|ro, ji|jalur|道路|どうろ|jalan raya
科|カ||ka|jurusan, bidang|科学|かがく|ilmu pengetahuan
積|セキ|つ.む|seki, tsumu|menumpuk|面積|めんせき|luas
他|タ|ほか|ta, hoka|lain|他人|たにん|orang lain
閉|ヘイ|し.める, と.じる|hei, shimeru, tojiru|menutup|閉店|へいてん|tutup toko
客|キャク, カク||kyaku, kaku|tamu|客室|きゃくしつ|kamar tamu
師|シ||shi|guru, ahli|医師|いし|dokter (formal)
登|トウ, ト|のぼ.る|tou, to, noboru|mendaki|登山|とざん|mendaki gunung
痛|ツウ|いた.い|tsuu, itai|sakit (nyeri)|腹痛|ふくつう|sakit perut
速|ソク|はや.い|soku, hayai|cepat (kecepatan)|速度|そくど|kecepatan
夢|ム|ゆめ|mu, yume|mimpi|夢中|むちゅう|asyik, tergila-gila
飛|ヒ|と.ぶ|hi, tobu|terbang|飛び込む|とびこむ|melompat masuk
号|ゴウ||gou|nomor|番号|ばんごう|nomor
単|タン||tan|tunggal, sederhana|簡単|かんたん|mudah
座|ザ|すわ.る|za, suwaru|duduk|座席|ざせき|kursi
完|カン||kan|sempurna, selesai|完成|かんせい|penyelesaian
降|コウ|お.りる, ふ.る|kou, oriru, furu|turun|以降|いこう|sejak, setelah
責|セキ|せ.める|seki, semeru|menyalahkan|責める|せめる|menyalahkan
危|キ|あぶ.ない|ki, abunai|bahaya|危険|きけん|bahaya
給|キュウ||kyuu|memberi, gaji|給料|きゅうりょう|gaji
苦|ク|くる.しい, にが.い|ku, kurushii, nigai|pahit, susah|苦手|にがて|tidak pandai
迎|ゲイ|むか.える|gei, mukaeru|menyambut|歓迎|かんげい|sambutan
具|グ||gu|alat|道具|どうぐ|perkakas
辞|ジ|や.める|ji, yameru|berhenti (kerja), kata|辞典|じてん|kamus
絵|カイ, エ||kai, e|lukisan, gambar|絵本|えほん|buku bergambar
馬|バ|うま|ba, uma|kuda|競馬|けいば|pacuan kuda
愛|アイ||ai|cinta|愛情|あいじょう|kasih sayang
彼|ヒ|かれ, かの|hi, kare, kano|dia (laki-laki)|彼女|かのじょ|dia (perempuan), pacar
未|ミ||mi|belum|未来|みらい|masa depan
冷|レイ|つめ.たい, ひ.える|rei, tsumetai, hieru|dingin (sentuhan)|冷蔵庫|れいぞうこ|kulkas
`;

const parse = (level: Kanji["level"], rows: string) =>
  rows
    .trim()
    .split("\n")
    .map((line) => {
      const [kanji, onyomi, kunyomi, romaji, arti, kata, bacaan, artiKata] = line.split("|");
      return { kanji, onyomi, kunyomi, romaji, arti, contohKata: { kata, bacaan, arti: artiKata }, level };
    });

export const kanjiData: Kanji[] = [...parse("N5", N5), ...parse("N4", N4), ...parse("N3", N3)].map((k, i) => ({
  id: i + 1,
  ...k,
}));
