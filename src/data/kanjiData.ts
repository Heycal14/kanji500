export type Kanji = {
  id: number;
  kanji: string;
  onyomi: string; // katakana, pisahkan dengan koma
  kunyomi: string; // hiragana, "." memisahkan okurigana
  romaji: string; // dipakai untuk soal "cara baca"
  arti: string; // pisahkan beberapa arti dengan koma
  contohKata: { kata: string; bacaan: string; arti: string };
  level: "N5" | "N4";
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
活|カツ||katsu|hidup, aktif|生活|せいかつ|kehidupan
忙|ボウ|いそが.しい|bou, isogashii|sibuk|忙しい|いそがしい|sibuk
季|キ||ki|musim|季節|きせつ|musim
節|セツ|ふし|setsu, fushi|ruas, musim|季節|きせつ|musim
晴|セイ|は.れる|sei, hareru|cerah|晴れ|はれ|cuaca cerah
雪|セツ|ゆき|setsu, yuki|salju|大雪|おおゆき|salju lebat
昨|サク||saku|kemarin, yang lalu|昨日|きのう|kemarin
祝|シュク|いわ.う|shuku, iwau|merayakan|お祝い|おいわい|perayaan, hadiah ucapan selamat
誕|タン||tan|kelahiran|誕生日|たんじょうび|hari ulang tahun
結|ケツ|むす.ぶ|ketsu, musubu|mengikat|結婚|けっこん|menikah
婚|コン||kon|pernikahan|結婚式|けっこんしき|resepsi pernikahan
幸|コウ|しあわ.せ, さいわ.い|kou, shiawase, saiwai|bahagia, beruntung|幸せ|しあわせ|bahagia
選|セン|えら.ぶ|sen, erabu|memilih|選ぶ|えらぶ|memilih
格|カク||kaku|status, kualifikasi|合格する|ごうかくする|lulus ujian
`;

const parse = (level: Kanji["level"], rows: string) =>
  rows
    .trim()
    .split("\n")
    .map((line) => {
      const [kanji, onyomi, kunyomi, romaji, arti, kata, bacaan, artiKata] = line.split("|");
      return { kanji, onyomi, kunyomi, romaji, arti, contohKata: { kata, bacaan, arti: artiKata }, level };
    });

export const kanjiData: Kanji[] = [...parse("N5", N5), ...parse("N4", N4)].map((k, i) => ({
  id: i + 1,
  ...k,
}));
