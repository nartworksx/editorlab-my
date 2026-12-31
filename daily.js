const topics=[
 [
  "0Pembukaan|Openings",
  "Tunjuk hasil sebelum tutorial.|Show the result before the tutorial.",
  "Buang salam panjang dalam versi pendek.|Trim long greetings in short edits.",
  "Buka dengan konflik utama watak.|Open on the character’s central conflict.",
  "Uji pembukaan tanpa tajuk.|Test an opening without a title.",
  "Bayangkan penutup melalui satu bunyi awal.|Foreshadow the ending with an opening sound."
 ],
 [
  "0Potongan aksi|Cutting action",
  "Tukar sudut ketika tangan bergerak.|Change angles mid-gesture.",
  "Padankan arah langkah antara klip.|Match walking direction across clips.",
  "Semak kedudukan jari pada potongan.|Check finger positions across the cut.",
  "Uji pertindihan satu bingkai pada aksi pantas.|Test a one-frame overlap on fast action.",
  "Sorok pertukaran babak di belakang objek melintas.|Hide a scene change behind a passing object."
 ],
 [
  "0Temu bual|Interviews",
  "Susun jawapan mengikut tema.|Group answers by theme.",
  "Kekalkan jeda sebelum jawapan emosi.|Keep the pause before an emotional answer.",
  "Gunakan reaksi dari detik sebenar.|Use reactions from the actual moment.",
  "Tutup potongan dialog dengan visual berkaitan.|Cover dialogue edits with relevant visuals.",
  "Semak makna petikan berbanding rakaman penuh.|Check the quote against the full recording."
 ],
 [
  "0Rentak|Pacing",
  "Tanda perubahan rentak muzik.|Mark changes in musical rhythm.",
  "Biarkan satu shot panjang selepas montaj.|Hold a long shot after a montage.",
  "Potong pada gerak, bukan setiap ketukan.|Cut on movement instead of every beat.",
  "Pendekkan shot berturut-turut untuk bina tekanan.|Shorten successive shots to build tension.",
  "Bandingkan dua versi tanpa muzik.|Compare two versions with music muted."
 ],
 [
  "0Sari kata|Captions",
  "Pecahkan teks pada hujung frasa.|Break text at phrase boundaries.",
  "Semak kontras teks di atas langit cerah.|Check text contrast over bright skies.",
  "Elak teks menutup mulut penutur.|Keep text clear of the speaker’s mouth.",
  "Padankan kemunculan teks dengan suku kata pertama.|Cue text on the first syllable.",
  "Uji kebolehbacaan pada kelajuan biasa.|Test readability at normal speed."
 ],
 [
  "0Transisi|Transitions",
  "Cuba potongan terus sebelum menambah efek.|Try a straight cut before effects.",
  "Padankan bentuk bulat antara dua lokasi.|Match circular shapes across locations.",
  "Mulakan bunyi babak seterusnya lebih awal.|Bring in the next scene’s sound early.",
  "Sambung dialog lama ke visual baharu.|Carry outgoing dialogue over the new image.",
  "Selaraskan kelajuan dua pergerakan kamera.|Match the speed of two camera moves."
 ],
 [
  "0B-roll|B-roll",
  "Senaraikan objek yang disebut penutur.|List objects mentioned by the speaker.",
  "Sediakan visual luas dan dekat bagi setiap lokasi.|Prepare wide and tight views of each location.",
  "Letak bukti visual ketika fakta disebut.|Show visual evidence as a fact is mentioned.",
  "Simpan shot neutral untuk sambungan sukar.|Save a neutral shot for a difficult transition.",
  "Potong kembali ke wajah pada kata penting.|Return to the face on the key word."
 ],
 [
  "0Susunan fail|File organisation",
  "Asingkan muzik daripada dialog.|Separate music from dialogue.",
  "Label klip mengikut lokasi.|Label clips by location.",
  "Simpan salinan timeline sebelum rombakan.|Duplicate the timeline before restructuring.",
  "Uji pautan media selepas pemindahan.|Check media links after moving files.",
  "Simpan senarai fon bersama arkib projek.|Include a font list in the project archive."
 ],
 [
  "0Eksport|Export",
  "Semak bingkai pertama dan terakhir.|Inspect the first and last frames.",
  "Semak ejaan nama dalam fail akhir.|Check name spellings in the final file.",
  "Uji eksport pendek pada adegan kompleks.|Test a short export of a complex scene.",
  "Bandingkan gerakan eksport dengan timeline.|Compare exported motion against the timeline.",
  "Periksa sinkronisasi audio dekat penghujung.|Check audio sync near the end."
 ],
 [
  "0Penceritaan|Story",
  "Nyatakan tujuan watak melalui aksi.|Show the character’s goal through action.",
  "Potong maklumat yang sudah jelas secara visual.|Trim information already clear visually.",
  "Susun babak mengikut sebab dan akibat.|Sequence scenes by cause and effect.",
  "Tangguh pendedahan penting sehingga reaksi.|Delay a key reveal until the reaction.",
  "Ulang motif pembukaan pada penutup.|Echo the opening motif at the end."
 ],
 [
  "1Imbangan putih|White balance",
  "Cari objek kelabu neutral.|Find a neutral grey object.",
  "Semak warna kulit selepas pembetulan.|Check skin after correction.",
  "Laraskan suhu sebelum tint.|Adjust temperature before tint.",
  "Bandingkan saluran RGB pada kawasan neutral.|Compare RGB channels on neutral areas.",
  "Asingkan dua sumber cahaya berlainan warna.|Isolate two differently coloured light sources."
 ],
 [
  "1Kontras|Contrast",
  "Lihat imej tanpa saturasi seketika.|Temporarily view the image without saturation.",
  "Semak tekstur baju hitam.|Check the texture in black clothing.",
  "Lindungi perincian awan ketika menaikkan kontras.|Protect cloud detail when adding contrast.",
  "Uji lengkung S yang lembut.|Test a gentle S curve.",
  "Ubah titik tengah kontras sambil memerhati wajah.|Adjust contrast pivot while watching faces."
 ],
 [
  "1Tona kulit|Skin tones",
  "Bandingkan pipi dengan leher.|Compare cheeks with the neck.",
  "Rujuk kulit di bawah cahaya neutral.|Reference skin under neutral light.",
  "Kurangkan merah berlebihan secara terpilih.|Reduce excess red selectively.",
  "Periksa sempadan topeng di sekitar rambut.|Check mask edges around hair.",
  "Jejak pelarasan apabila wajah bergerak.|Track corrections as the face moves."
 ],
 [
  "1LUT|LUTs",
  "Semak ruang warna input LUT.|Verify the LUT input colour space.",
  "Cuba kekuatan separuh dahulu.|Try half strength first.",
  "Betulkan pendedahan sebelum LUT kreatif.|Correct exposure before a creative LUT.",
  "Periksa warna neon selepas LUT.|Inspect neon colours after the LUT.",
  "Elakkan transformasi teknikal berganda.|Avoid doubling a technical transform."
 ],
 [
  "1Padanan shot|Shot matching",
  "Pilih satu bingkai rujukan.|Choose one reference frame.",
  "Bandingkan kecerahan subjek dahulu.|Compare subject brightness first.",
  "Padankan objek yang sama antara sudut.|Match shared objects across angles.",
  "Semak nisbah terang dan gelap latar.|Check the background light-to-dark ratio.",
  "Mainkan urutan penuh untuk kesan lonjakan warna.|Play the sequence to spot colour jumps."
 ],
 [
  "1Saturasi|Saturation",
  "Bandingkan dengan imej asal.|Compare against the original image.",
  "Periksa warna papan tanda terang.|Check brightly coloured signs.",
  "Kurangkan warna yang mengganggu subjek.|Mute colours that distract from the subject.",
  "Uji pengurangan saturasi pada bayang sahaja.|Test desaturating just the shadows.",
  "Semak jalur warna pada langit selepas pelarasan.|Check skies for banding after adjustments."
 ],
 [
  "1Malam|Night scenes",
  "Simpan satu titik terang sebagai fokus.|Keep one bright point as a focus.",
  "Kekalkan warna lampu jalan yang berbeza.|Preserve different streetlight colours.",
  "Semak hingar apabila mengangkat bayang.|Check noise when lifting shadows.",
  "Asingkan pantulan neon daripada tona kulit.|Separate neon reflections from skin tones.",
  "Uji peralihan lembut pada lampu kereta.|Test soft highlight roll-off on headlights."
 ],
 [
  "1Gaya filem|Film look",
  "Pilih satu palet warna rujukan.|Choose a reference palette.",
  "Uji hitam sedikit pudar.|Try slightly lifted blacks.",
  "Bezakan suhu bayang dan cahaya.|Separate shadow and highlight temperatures.",
  "Nilai saiz grain pada paparan penuh.|Judge grain size at full resolution.",
  "Uji grain selepas pemampatan akhir.|Test grain after final compression."
 ],
 [
  "1Skop warna|Colour scopes",
  "Cari puncak terang pada waveform.|Locate highlights on the waveform.",
  "Semak saluran yang terpotong pada RGB parade.|Check RGB parade for clipped channels.",
  "Pantau arah perubahan hue pada vectorscope.|Watch hue changes on the vectorscope.",
  "Asingkan kulit sementara untuk bacaan warna.|Temporarily isolate skin for a scope reading.",
  "Bandingkan skop sebelum dan selepas transformasi.|Compare scopes before and after transforms."
 ],
 [
  "1Warna produk|Product colour",
  "Rakam kad warna bersama produk.|Shoot a colour chart with the product.",
  "Gunakan sampel fizikal sebagai rujukan.|Use a physical sample as reference.",
  "Neutralisasikan pantulan dinding berwarna.|Neutralise coloured wall reflections.",
  "Kunci warna logo sebelum mengubah latar.|Protect logo colours before grading backgrounds.",
  "Semak warna bahan berkilat dari beberapa sudut.|Check glossy materials across angles."
 ],
 [
  "2Dialog|Dialogue",
  "Dengar dialog tanpa muzik.|Listen to dialogue without music.",
  "Samakan tahap setiap penutur.|Balance speaker levels.",
  "Kurangkan nafas kuat secara manual.|Lower loud breaths manually.",
  "Isi potongan dengan bunyi bilik.|Fill cuts with room tone.",
  "Periksa bunyi S selepas pemampatan.|Check sibilance after compression."
 ],
 [
  "2Muzik|Music",
  "Mulakan dengan volum rendah.|Start at a low volume.",
  "Turunkan muzik sebelum dialog.|Duck music just before speech.",
  "Naikkan muzik ketika jeda panjang.|Lift music in longer pauses.",
  "Sambung frasa pada kord sepadan.|Join phrases on matching chords.",
  "Selaraskan nota akhir dengan penutup visual.|Align the last note with the final image."
 ],
 [
  "2Hingar|Noise",
  "Kenal pasti kipas sebelum rakaman.|Identify fans before recording.",
  "Rakam beberapa saat suasana tanpa suara.|Record a few seconds without speech.",
  "Uji penapisan pada bahagian perlahan.|Test filtering on quiet passages.",
  "Kurangkan kesan jika suara menjadi metalik.|Back off if voices sound metallic.",
  "Bandingkan hasil pada volum yang sama.|Compare results at matched volume."
 ],
 [
  "2Efek bunyi|Sound effects",
  "Padankan bunyi dengan sentuhan objek.|Sync sounds to object contact.",
  "Pilih bunyi tapak kaki mengikut permukaan.|Match footsteps to the surface.",
  "Rendahkan bunyi objek jauh.|Lower distant objects.",
  "Gabungkan hentakan rendah dengan klik pendek.|Layer a low impact with a short click.",
  "Selaraskan gema dengan saiz bilik.|Match reverb to room size."
 ],
 [
  "2Ruang stereo|Stereo space",
  "Letak dialog utama di tengah.|Centre the main dialogue.",
  "Dengar campuran dalam mono.|Listen to the mix in mono.",
  "Gerakkan bunyi perlahan mengikut subjek.|Pan gently with the subject.",
  "Semak saluran kiri dan kanan berasingan.|Check left and right channels separately.",
  "Periksa fasa jika suara hilang dalam mono.|Check phase if voices disappear in mono."
 ],
 [
  "2Potongan audio|Audio edits",
  "Elak memotong hujung perkataan.|Avoid cutting word endings.",
  "Gunakan fade pendek untuk membuang klik.|Use short fades to remove clicks.",
  "Cuba crossfade antara dua suasana.|Crossfade between two ambiences.",
  "Kekalkan ekor gema selepas potongan.|Preserve reverb tails after a cut.",
  "Cari titik sifar gelombang untuk sambungan halus.|Find zero crossings for smooth joins."
 ],
 [
  "2EQ|EQ",
  "Dengar bunyi rendah yang tidak diperlukan.|Listen for unwanted low rumble.",
  "Uji penapis laluan tinggi secara perlahan.|Ease in a high-pass filter.",
  "Kurangkan frekuensi yang menutup dialog.|Cut frequencies masking speech.",
  "Uji potongan sempit pada dengung tetap.|Try a narrow cut on steady hum.",
  "Bandingkan EQ dalam campuran penuh.|Compare EQ in the full mix."
 ],
 [
  "2Dinamik|Dynamics",
  "Turunkan puncak kuat sebelum pemampat.|Lower loud peaks before compression.",
  "Gunakan nisbah rendah dahulu.|Start with a low ratio.",
  "Semak kejelasan konsonan selepas mampatan.|Check consonants after compression.",
  "Sesuaikan masa pelepasan dengan rentak.|Match release time to rhythm.",
  "Periksa perubahan hingar antara ayat.|Watch noise changes between sentences."
 ],
 [
  "2Semakan audio|Audio review",
  "Uji pada pembesar suara telefon.|Test on phone speakers.",
  "Semak klik dengan fon kepala.|Check for clicks on headphones.",
  "Dengar sekali tanpa melihat visual.|Listen once without watching.",
  "Semak trek panduan sudah dibisukan.|Verify guide tracks are muted.",
  "Uji semula puncak pada fail mampat.|Recheck peaks in the compressed file."
 ],
 [
  "2Suasana|Ambience",
  "Rakam latar setiap lokasi.|Record ambience at every location.",
  "Pilih bunyi yang menandakan waktu.|Choose sounds that suggest time of day.",
  "Lapiskan angin perlahan di bawah dialog luar.|Layer quiet wind under outdoor dialogue.",
  "Elakkan ulangan bunyi yang mudah dikenali.|Avoid obviously repeating sounds.",
  "Ubah pantulan apabila kamera masuk ke dalam.|Change reflections when moving indoors."
 ],
 [
  "3DaVinci Resolve · Media",
  "Asingkan bin mengikut hari rakaman.|Split bins by shoot day.",
  "Label kamera dalam metadata.|Label cameras in metadata.",
  "Cari klip pendua melalui nama fail.|Check for duplicates by filename.",
  "Susun Smart Bin berdasarkan metadata kamera.|Build a Smart Bin from camera metadata.",
  "Uji pautan semula pada salinan projek.|Test relinking on a project copy."
 ],
 [
  "3DaVinci Resolve · Edit",
  "Tandakan pilihan terbaik dengan marker.|Mark your best takes.",
  "Letak trek teks di atas visual.|Place text tracks above footage.",
  "Semak trek terkunci sebelum ripple edit.|Check locked tracks before ripple edits.",
  "Guna slip untuk menukar isi tanpa mengubah durasi.|Slip footage to change content without changing duration.",
  "Semak sambungan audio selepas trim berbilang trek.|Check audio joins after multitrack trims."
 ],
 [
  "3DaVinci Resolve · Color",
  "Namakan nod mengikut fungsi.|Name nodes by function.",
  "Pisahkan imbangan putih dan gaya kreatif.|Separate balance and creative styling.",
  "Simpan still rujukan dalam Gallery.|Save a reference still in the Gallery.",
  "Mainkan semula topeng yang dijejak.|Review tracked masks in motion.",
  "Asingkan pelarasan kumpulan daripada pembetulan klip.|Separate group looks from clip corrections."
 ],
 [
  "3DaVinci Resolve · Fusion",
  "Namakan nod Merge dengan jelas.|Give Merge nodes descriptive names.",
  "Semak sambungan latar dan subjek.|Verify background and foreground connections.",
  "Periksa alpha pada latar bercorak.|Inspect alpha over a patterned background.",
  "Haluskan animasi melalui lengkung Spline.|Smooth animation with Spline curves.",
  "Semak sempadan imej selepas transformasi.|Check image boundaries after transforms."
 ],
 [
  "3DaVinci Resolve · Fairlight",
  "Label trek dialog, muzik dan kesan.|Label dialogue, music and effects tracks.",
  "Dengar setiap mikrofon secara solo.|Solo each microphone.",
  "Laraskan gain klip sebelum fader.|Adjust clip gain before fader moves.",
  "Kumpulkan dialog pada satu bus.|Route dialogue to one bus.",
  "Semak automasi fader sebelum eksport.|Review fader automation before export."
 ],
 [
  "3DaVinci Resolve · Deliver",
  "Semak lokasi render.|Verify the render folder.",
  "Periksa julat masuk dan keluar.|Check in and out points.",
  "Pastikan trek audio yang betul dipilih.|Verify the selected audio track.",
  "Bezakan eksport klip individu dan timeline penuh.|Check individual clips versus single render mode.",
  "Bandingkan tahap hitam render dengan timeline.|Compare rendered black levels with the timeline."
 ],
 [
  "3DaVinci Resolve · Proxy",
  "Pilih klip paling berat untuk proxy.|Prioritise heavy clips for proxies.",
  "Simpan proxy dalam folder khusus.|Keep proxies in a dedicated folder.",
  "Semak resolusi proxy pada shot luas.|Check proxy resolution on wide shots.",
  "Tukar ke asal sebelum menilai fokus.|Switch to originals before judging focus.",
  "Sahkan media asal tersedia sebelum render.|Confirm source media is online before rendering."
 ],
 [
  "4Premiere Pro · Sequence",
  "Namakan sequence dengan format skrin.|Name sequences by aspect ratio.",
  "Padankan kadar bingkai dengan rancangan eksport.|Match frame rate to delivery plans.",
  "Asingkan versi menegak melalui salinan sequence.|Duplicate sequences for vertical versions.",
  "Semak tetapan warna sequence sebelum grading.|Review sequence colour settings before grading.",
  "Audit sequence bersarang untuk perubahan skala.|Audit nested sequences for scaling changes."
 ],
 [
  "4Premiere Pro · Timeline",
  "Gunakan warna label mengikut jenis klip.|Colour-code clip types.",
  "Kunci trek muzik yang sudah siap.|Lock finished music tracks.",
  "Semak sasaran trek sebelum tampal.|Check track targeting before pasting.",
  "Guna rolling edit untuk mengekalkan durasi.|Use rolling edits to preserve duration.",
  "Semak sync lock sebelum membuang jurang.|Check sync locks before closing gaps."
 ],
 [
  "4Premiere Pro · Lumetri",
  "Pilih bingkai rujukan sebelum melaras.|Choose a reference frame before adjusting.",
  "Semak pendedahan pada wajah.|Check exposure on faces.",
  "Bandingkan perubahan menggunakan bypass.|Compare changes with bypass.",
  "Semak matte HSL pada subjek bergerak.|Inspect HSL mattes on moving subjects.",
  "Semak urutan efek pada adjustment layer.|Review effect order on adjustment layers."
 ],
 [
  "4Premiere Pro · Multicam",
  "Label sudut sebelum sinkronisasi.|Label angles before syncing.",
  "Tandakan tepukan sebagai rujukan.|Mark a clap as reference.",
  "Tetapkan audio utama sebelum tukar kamera.|Set the master audio before switching angles.",
  "Semak drift dekat hujung persembahan.|Check for drift near the performance end.",
  "Simpan versi multicam sebelum flatten.|Save a multicam version before flattening."
 ],
 [
  "4Premiere Pro · Grafik|Premiere Pro · Graphics",
  "Satukan gaya nama penutur.|Unify speaker name styles.",
  "Semak tajuk pada resolusi akhir.|Check titles at delivery resolution.",
  "Kumpulkan lapisan grafik berkaitan.|Group related graphic layers.",
  "Betulkan titik sauh sebelum animasi skala.|Set anchor points before animating scale.",
  "Uji templat dengan nama paling panjang.|Test templates with the longest name."
 ],
 [
  "4Premiere Pro · Audio",
  "Bezakan trek mono dan stereo.|Distinguish mono and stereo tracks.",
  "Namakan trek suara latar.|Name voice-over tracks.",
  "Semak pemetaan saluran mikrofon.|Review microphone channel mapping.",
  "Gunakan submix untuk muzik berlapis.|Use a submix for layered music.",
  "Semak keyframe automatik selepas mengubah dialog.|Review automatic keyframes after dialogue changes."
 ],
 [
  "4Premiere Pro · Export",
  "Padankan nama eksport dengan versi sequence.|Match export names to sequence versions.",
  "Semak pilihan audio dalam eksport.|Check audio export settings.",
  "Pastikan kapsyen terbakar jika diperlukan.|Verify burned-in captions when needed.",
  "Bandingkan dua bitrate pada gerakan pantas.|Compare two bitrates on fast motion.",
  "Periksa gradien selepas pemampatan perkakasan.|Check gradients after hardware encoding."
 ],
 [
  "5CapCut · Reels",
  "Tetapkan kanvas menegak dahulu.|Start with a vertical canvas.",
  "Semak ruang untuk ikon aplikasi.|Leave room for app icons.",
  "Pastikan mata kekal dalam bingkai.|Keep eyes within the frame.",
  "Uji potongan pertama tanpa bunyi.|Test the first cut silently.",
  "Gerakkan crop mengikut subjek dengan keyframe.|Keyframe the crop to follow the subject."
 ],
 [
  "5CapCut · Teks|CapCut · Text",
  "Pilih fon yang jelas pada telefon.|Choose a phone-readable font.",
  "Hadkan warna penekanan kepada satu.|Use one accent colour.",
  "Uji bayang teks pada latar sibuk.|Test text shadow on busy footage.",
  "Padankan gaya kapsyen antara klip.|Match caption styles across clips.",
  "Semak kedudukan selepas tukar format.|Recheck positions after aspect changes."
 ],
 [
  "5CapCut · Kelajuan|CapCut · Speed",
  "Tanda puncak aksi dahulu.|Mark the action peak first.",
  "Pendekkan masa menunggu antara langkah.|Shorten waits between steps.",
  "Semak gerakan perlahan pada tangan.|Inspect slow motion on hands.",
  "Letak perubahan kelajuan semasa kamera bergerak.|Place speed changes during camera motion.",
  "Semak bingkai rekaan di tepi objek.|Inspect interpolated frames at object edges."
 ],
 [
  "5CapCut · Muzik|CapCut · Music",
  "Semak hak guna lagu untuk projek.|Check music permissions for your project.",
  "Tandakan kemasukan korus.|Mark the chorus entrance.",
  "Selaraskan perubahan visual dengan dram.|Sync visual changes to drums.",
  "Uji fade muzik ketika penutup.|Test a music fade at the ending.",
  "Semak semula ketukan selepas trim klip.|Recheck beat alignment after trims."
 ],
 [
  "5CapCut · Overlay",
  "Pastikan subjek utama tidak tertutup.|Keep the main subject visible.",
  "Kurangkan kelegapan grafik sokongan.|Lower supporting graphic opacity.",
  "Potong overlay mengikut tempoh penerangan.|Trim overlays to the explanation.",
  "Gunakan feather untuk sempadan lembut.|Feather mask boundaries.",
  "Semak gerakan overlay bingkai demi bingkai.|Check overlay motion frame by frame."
 ],
 [
  "5CapCut · Vlog",
  "Susun lokasi mengikut perjalanan.|Arrange locations in travel order.",
  "Pilih satu detik kuat setiap lokasi.|Pick one strong moment per stop.",
  "Simpan bunyi asal untuk suasana.|Retain location sound for atmosphere.",
  "Sambung gerak kamera antara lokasi.|Match camera motion across locations.",
  "Uji penutup yang kembali ke pembukaan.|Try an ending that loops into the opening."
 ],
 [
  "5CapCut · Projek|CapCut · Projects",
  "Simpan draf sebelum menukar gaya.|Save a draft before changing style.",
  "Pastikan fail sumber masih boleh dibuka.|Make sure source files still open.",
  "Semak kesan yang memerlukan akses tambahan.|Check effects that need extra access.",
  "Eksport sampel sebelum berkongsi versi akhir.|Export a sample before sharing the final.",
  "Uji salinan projek sebelum mengosongkan storan.|Test a project copy before clearing storage."
 ],
 [
  "6AI · Transkripsi|AI · Transcription",
  "Pilih bahasa utama rakaman.|Select the recording’s main language.",
  "Betulkan nama jenama secara manual.|Correct brand names manually.",
  "Semak angka dengan audio asal.|Verify numbers against source audio.",
  "Tandakan pertukaran bahasa untuk semakan.|Flag language switches for review.",
  "Sahkan identiti penutur apabila suara bertindih.|Verify speaker identity during overlaps."
 ],
 [
  "6AI · Visual",
  "Jelaskan subjek dalam satu frasa.|Define the subject in one phrase.",
  "Nyatakan arah cahaya dalam arahan.|Specify light direction in the prompt.",
  "Pilih nisbah skrin sebelum menjana.|Choose aspect ratio before generating.",
  "Ubah hanya satu pemboleh ubah setiap percubaan.|Change one variable per attempt.",
  "Periksa kesinambungan bayang antara imej.|Check shadow continuity across images."
 ],
 [
  "6AI · Pembersihan suara|AI · Voice cleanup",
  "Simpan trek suara asal.|Preserve the original vocal track.",
  "Mulakan dengan pemprosesan ringan.|Start with gentle processing.",
  "Periksa perkataan perlahan yang hilang.|Check for missing soft words.",
  "Dengar kesan pada bunyi nafas.|Listen for breathing artefacts.",
  "Campur semula sedikit suara asal jika terlalu kering.|Blend in the original if the result sounds too dry."
 ],
 [
  "6AI · Topeng|AI · Masking",
  "Pilih bingkai subjek paling jelas.|Choose the clearest subject frame.",
  "Semak tepi rambut pada latar cerah.|Check hair edges on a light background.",
  "Tandakan saat objek melintas.|Mark moments of occlusion.",
  "Tambah pembetulan manual ketika topeng terlepas.|Add manual corrections when masks slip.",
  "Semak kelipan matte pada kelajuan penuh.|Review matte flicker at full speed."
 ],
 [
  "6AI · Terjemahan|AI · Translation",
  "Sediakan glosari istilah projek.|Prepare a project glossary.",
  "Kekalkan ejaan nama khas.|Preserve proper name spellings.",
  "Semak nada bahasa dengan penutur fasih.|Check tone with a fluent speaker.",
  "Pecahkan terjemahan panjang kepada unit bacaan.|Split lengthy translations into readable units.",
  "Uji ruang teks selepas terjemahan.|Test text fit after translation."
 ],
 [
  "6AI · Pemilihan klip|AI · Clip selection",
  "Tetapkan tema sebelum meminta sorotan.|Set a theme before requesting highlights.",
  "Padankan cadangan dengan kod masa.|Match suggestions to timecodes.",
  "Dengar konteks sebelum petikan.|Listen to the context preceding a quote.",
  "Keluarkan petikan berulang daripada senarai.|Remove repeated quotes from selections.",
  "Semak klip visual yang tiada dalam transkrip.|Review visual moments missing from transcripts."
 ],
 [
  "6AI · Semakan|AI · Review",
  "Pastikan izin sebelum memuat naik bahan klien.|Get permission before uploading client material.",
  "Tanda aset janaan dalam folder projek.|Label generated assets in project folders.",
  "Periksa tulisan kecil dalam imej janaan.|Inspect small lettering in generated images.",
  "Semak pantulan objek dalam cermin.|Check object reflections in mirrors.",
  "Simpan rekod arahan dan versi yang dipilih.|Record prompts and selected versions."
 ],
 [
  "7Komposisi|Composition",
  "Semak ruang di atas kepala.|Check headroom.",
  "Beri ruang ke arah pandangan.|Leave room in the gaze direction.",
  "Gunakan garis jalan untuk memandu mata.|Use road lines to lead the eye.",
  "Asingkan siluet daripada objek belakang.|Separate silhouettes from background objects.",
  "Uji komposisi simetri ketika konflik memuncak.|Test symmetry at a moment of conflict."
 ],
 [
  "7Cahaya|Lighting",
  "Cari cahaya tingkap yang lembut.|Find soft window light.",
  "Alih subjek daripada dinding.|Move the subject away from the wall.",
  "Gunakan kad putih untuk memantul cahaya.|Bounce light with a white card.",
  "Gelapkan sisi muka dengan kain hitam di luar bingkai.|Use off-camera black fabric for negative fill.",
  "Padankan arah cahaya antara sudut bertentangan.|Match light direction across reverse angles."
 ],
 [
  "7Fokus|Focus",
  "Fokus pada mata terdekat.|Focus on the nearest eye.",
  "Besarkan pratonton untuk semak ketajaman.|Magnify the preview to check sharpness.",
  "Tanda jarak mula dan akhir subjek.|Mark starting and ending distances.",
  "Latih peralihan fokus mengikut dialog.|Rehearse focus pulls to dialogue.",
  "Semak perubahan saiz bingkai semasa fokus berubah.|Check for framing shifts during focus pulls."
 ],
 [
  "7Pergerakan kamera|Camera moves",
  "Rakam beberapa saat sebelum bergerak.|Record a few seconds before moving.",
  "Tetapkan bingkai akhir dahulu.|Set the end frame first.",
  "Mulakan pan mengikut gerak subjek.|Start panning with subject movement.",
  "Padankan kelajuan dolly dengan langkah.|Match dolly speed to footsteps.",
  "Uji gerakan berlawanan untuk menambah ketegangan.|Test opposing movement to build tension."
 ],
 [
  "7Lensa|Lenses",
  "Bersihkan lensa sebelum rakaman.|Clean the lens before shooting.",
  "Bandingkan wajah dari dua jarak.|Compare faces from two distances.",
  "Periksa tepi bingkai lensa luas.|Inspect wide-lens frame edges.",
  "Uji flare dengan mengubah sudut sedikit.|Test flare with small angle changes.",
  "Padankan perspektif melalui kedudukan kamera.|Match perspective through camera position."
 ],
 [
  "7Kesinambungan|Continuity",
  "Ambil foto susunan prop.|Photograph prop placement.",
  "Catat tangan yang memegang objek.|Note which hand holds the object.",
  "Semak paras air antara rakaman.|Check water levels between takes.",
  "Kekalkan arah pandang antara watak.|Maintain eyelines across characters.",
  "Gunakan shot neutral sebelum melintasi paksi.|Use a neutral shot before crossing the axis."
 ],
 [
  "7Rakaman luar|Exterior shoots",
  "Semak arah matahari di lokasi.|Check sun direction on location.",
  "Pilih latar tanpa gangguan trafik visual.|Pick a background free of distracting movement.",
  "Rakam langit tambahan untuk sambungan.|Capture extra sky cutaways.",
  "Kunci imbangan putih ketika awan bergerak.|Lock white balance as clouds move.",
  "Susun shot mengikut perubahan bayang.|Schedule shots around shifting shadows."
 ],
 [
  "7Rakaman produk|Product shots",
  "Bersihkan habuk pada permukaan.|Remove surface dust.",
  "Halakan label ke arah kamera.|Face the label toward camera.",
  "Bentuk pantulan dengan kad hitam.|Shape reflections with black cards.",
  "Gunakan cahaya sisi untuk tekstur.|Use side light for texture.",
  "Selaraskan putaran produk dengan fokus.|Synchronise product rotation and focus."
 ],
 [
  "7Rakaman telefon|Phone footage",
  "Semak ruang storan sebelum mula.|Check available storage before shooting.",
  "Bersihkan kamera belakang.|Wipe the rear camera.",
  "Kunci pendedahan untuk pan yang sekata.|Lock exposure for an even pan.",
  "Elakkan pertukaran lensa ketika dialog.|Avoid lens changes during dialogue.",
  "Uji kelipan lampu pada kadar bingkai pilihan.|Test light flicker at your chosen frame rate."
 ],
 [
  "7Sudut kamera|Camera angles",
  "Mulakan temu bual pada paras mata.|Start interviews at eye level.",
  "Cuba sudut rendah untuk menonjolkan skala.|Try a low angle to emphasise scale.",
  "Rakam dari atas untuk langkah kerja tangan.|Shoot overhead for hands-on instructions.",
  "Semak objek yang menutup bahu watak.|Check objects obscuring character shoulders.",
  "Ubah sudut dengan ketara untuk mengelak jump cut.|Change angle decisively to avoid jump cuts."
 ],
 [
  "0Animasi teks|Text motion",
  "Biarkan teks berhenti untuk dibaca.|Hold text still for reading.",
  "Gerakkan tajuk dari arah yang konsisten.|Move titles in from a consistent direction.",
  "Gunakan ease-out apabila teks tiba.|Ease out as text arrives.",
  "Bezakan masa masuk tajuk dan subtajuk.|Stagger title and subtitle entrances.",
  "Uji motion blur pada saiz tulisan kecil.|Test motion blur on small type."
 ],
 [
  "1Hitam putih|Black and white",
  "Pilih subjek dengan siluet jelas.|Pick subjects with clear silhouettes.",
  "Semak pemisahan pakaian dan latar.|Check clothing separation from backgrounds.",
  "Uji campuran saluran merah pada wajah.|Test red channel weighting on faces.",
  "Gelapkan langit melalui saluran biru secara terkawal.|Gently darken skies through blue channel weighting.",
  "Periksa hingar setiap saluran sebelum mencampur.|Check individual channel noise before mixing."
 ],
 [
  "2Suara latar|Voice-over",
  "Tanda tempat bernafas dalam skrip.|Mark breathing points in the script.",
  "Kekalkan jarak mulut ke mikrofon.|Keep a consistent mic distance.",
  "Uji sedikit sudut sisi untuk bunyi P.|Test an off-axis angle for plosives.",
  "Rakam pilihan penekanan bagi ayat penting.|Record alternate emphasis for key lines.",
  "Padankan akustik semasa merakam semula ayat.|Match acoustics for pickup lines."
 ],
 [
  "0Dokumentari|Documentary",
  "Catat tarikh rakaman arkib.|Log archival footage dates.",
  "Bezakan visual ilustrasi dengan bukti.|Distinguish illustrations from evidence.",
  "Susun garis masa peristiwa sebelum menyunting.|Map event chronology before editing.",
  "Semak ejaan lokasi pada peta.|Verify place names on maps.",
  "Pastikan susunan reaksi tidak mengubah maksud.|Ensure reaction sequencing preserves meaning."
 ],
 [
  "7Persediaan set|Set preparation",
  "Sediakan senarai shot penting.|Make a list of essential shots.",
  "Periksa pantulan kru pada kaca.|Check glass for crew reflections.",
  "Sediakan satu rakaman latar kosong.|Record a clean background plate.",
  "Rakam carta fokus sebelum perubahan lensa.|Shoot a focus chart before lens changes.",
  "Catat tetapan kamera untuk penggambaran semula.|Log camera settings for reshoots."
 ]
];
function startDaily(){
  const categories=['Editing','Colour grading','Audio','DaVinci Resolve','Premiere Pro','CapCut','AI Tools','Sinematografi|Cinematography'];
  const levels=['Asas|Beginner','Asas|Beginner','Pertengahan|Intermediate','Pertengahan|Intermediate','Lanjutan|Advanced'];
  const visuals=['studio','gold','city','studio','city','gold','eclipse','eclipse'];
  const tips=Array.from({length:365},(_,n)=>{
    const index=(n*57)%365;
    const [topic,...advice]=topics[index%73],level=Math.floor(index/73),cat=+topic[0];
    const custom=site.tips?.find(row=>+row.id===n+1);
    return {id:n,cat,level:Math.floor(level/2),tag:[t(categories[cat]),t(levels[level])].join(' · '),title:t(custom?.title||topic.slice(1)),body:custom?.body?t(custom.body):t(advice[level])+' '+t(notes[index%73]),image:visuals[cat]};
  });
  const library=one('#library'),search=one('#library input'),dayMs=86400000;
  let day,selected,onlySaved=false;
  const levelsUnique=[levels[0],levels[2],levels[4]];
  function filterSelect(list,label){
    const el=document.createElement('select');
    el.setAttribute('aria-label',t(label));
    el.innerHTML=[label,...list].map(l=>'<option>'+t(l)+'</option>').join('');
    el.onchange=render;search.after(el);return el;
  }
  const difficulty=filterSelect(levelsUnique,'Semua tahap|All levels');
  const category=filterSelect(categories,'Semua kategori|All categories');
  const calendar=one('#calendar');
  calendar.innerHTML='<label>'+t('Pilih tarikh|Pick date')+'<input type="date"></label>';
  const picker=calendar.querySelector('input');
  picker.onchange=()=>{if(picker.value&&picker.validity.valid){show(Math.floor(picker.valueAsNumber/dayMs));one('#archive').click();one('#tips').scrollIntoView()}};
  one('#archive').setAttribute('aria-expanded','false');
  const saved=new Set(JSON.parse(get('saved','[]')));
  const wrap=n=>(n%365+365)%365;
  const date=n=>new Date(n*dayMs).toLocaleDateString(en?'en-GB':'ms-MY',{dateStyle:'long',timeZone:'UTC'});
  function render(){
    if(library.hidden)return;
    const q=search.value.trim().toLowerCase();
    const rows=[];
    for(let i=0;i<365;i++){
      const tip=tips[wrap(day-i)];
      if(category.selectedIndex&&tip.cat!==category.selectedIndex-1)continue;
      if(difficulty.selectedIndex&&tip.level!==difficulty.selectedIndex-1)continue;
      if(onlySaved&&!saved.has(tip.id))continue;
      if(![tip.title,tip.body,tip.tag].join(' ').toLowerCase().includes(q))continue;
      rows.push(`<button data-day="${day-i}"><span>${date(day-i)} · ${tip.tag}</span>${tip.title} — ${tip.body}</button>`);
    }
    one('#results').innerHTML=rows.join('')||'<p>'+t('Tiada tip ditemui.|No matching tips.')+'</p>';
  }
  function show(n){
    selected=n;
    picker.min=new Date((day-364)*dayMs).toISOString().slice(0,10);
    picker.max=new Date(day*dayMs).toISOString().slice(0,10);
    picker.value=new Date(n*dayMs).toISOString().slice(0,10);
    const tip=tips[wrap(n)],isSaved=saved.has(tip.id);
    one('time').dateTime=new Date(n*dayMs).toISOString().slice(0,10);
    one('time').textContent=date(n);
    one('#category').textContent=tip.tag;
    one('#title').textContent=tip.title;
    one('#advice').textContent=tip.body;
    const marks=[
      '<path d="M6 10h68v24H6zM85 10h69v24H85zM25 42h90v22H25zM79 1v72"/>',
      '<circle cx="62" cy="30" r="25" stroke="#ff9766"/><circle cx="98" cy="30" r="25" stroke="#91ccff"/><circle cx="80" cy="48" r="25" stroke="#e99aff"/>',
      Array.from({length:30},(_,i)=>{const h=4+26*Math.abs(Math.sin(i/4)*Math.cos(i*3));return '<path d="M'+(5+i*5)+' '+(38-h)+'v'+2*h+'"/>'}).join(''),
      '<path d="M4 22h38v28H4zM60 5h38v27H60zM60 46h38v26H60zM117 22h38v28H117zM42 35h9V18h9M51 35v24h9M98 18h10v41H98M108 35h9"/>',
      '<path d="M8 6v64h144M8 66Q50 66 75 35T152 5"/><circle cx="75" cy="35" r="5"/>',
      '<rect x="54" y="3" width="52" height="70" rx="6"/><path d="M59 15h42v40H59zM62 62h32"/>',
      '<path d="M78 4Q78 37 40 37Q78 37 78 72Q78 37 116 37Q78 37 78 4ZM118 2v20M108 12h20"/>',
      '<path d="M5 24V4h25M130 4h25v20M5 52v20h25M130 72h25V52M55 4v68M105 4v68M5 27h150M5 49h150"/>'
    ];
    one('#category').insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 160 76">'+marks[tip.cat]+'</svg>');
    one('.tip').style.setProperty('--visual','url('+tip.image+'.webp)');
    one('#waTip').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent('EditorLab Daily · '+tip.title+'\n'+tip.body),'_blank','noopener,noreferrer');
    one('#card').onclick=()=>{
      const panel=document.createElement('dialog');
      panel.className='policy';
      panel.innerHTML='<h2>'+t('Kad tip|Tip card')+'</h2><div class="looks"></div><button class="btn">'+t('Tutup|Close')+'</button>';
      for(const [ratio,h] of [['9:16',1920],['4:5',1350],['1:1',1080]]){
        const b=document.createElement('button');b.textContent=ratio+' ↓';b.onclick=()=>storyCard(tip,date(n),h);
        panel.querySelector('.looks').append(b);
      }
      panel.querySelector('.btn').onclick=()=>panel.close();panel.onclose=()=>panel.remove();
      document.body.append(panel);panel.showModal();
    };
    const challenges=['Cuba dua potongan pada klip 10 saat dan pilih versi yang lebih jelas.|Try two cuts on a ten-second clip and choose the clearer version.','Bandingkan dua versi satu bingkai menggunakan tip ini.|Compare two versions of a frame using this tip.','Rakam dan bandingkan dua campuran audio 15 saat.|Record and compare two 15-second mixes.','Uji teknik ini dalam salinan projek Resolve.|Test this on a duplicate Resolve project.','Cuba teknik ini dalam sequence latihan.|Try this in a practice sequence.','Gunakan pada satu draf video menegak.|Apply this to a vertical draft.','Semak satu hasil AI dan catat satu pembetulan manual.|Review one AI output and note a manual fix.','Rakam dua sudut dan bandingkan kesannya.|Record two angles and compare the effect.'];
    const done=()=>get('challenge-'+n,'')==='yes';
    one('#challenge').innerHTML='<div><strong>'+t('Cabaran|Challenge')+' · '+tip.title+'</strong><p>'+t(challenges[tip.cat])+'</p></div><button></button><span></span>';
    const check=one('#challenge button');
    function mark(){
      press(check,done());check.textContent=t(done()?'Selesai ✓|Done ✓':'Tandakan selesai|Mark complete');
      const streak=+get('streak','0');
      const best=Math.max(+get('best-streak','0'),streak);
      put('best-streak',best);
      one('#achievements').innerHTML=[7,30,100,365].map(d=>'<span class="'+(best>=d?'hit':'')+'">'+(best>=d?'★':'☆')+' '+d+t(' hari| days')+'</span>').join('');
      one('#challenge span').textContent=streak+' '+t('hari membaca|reading days');
    }
    mark();check.onclick=()=>{put('challenge-'+n,done()?'no':'yes');mark()};
    one('#today').disabled=day===n;
    one('#save').textContent=t(isSaved?'Disimpan|Saved':'Simpan|Save');
    press(one('#save'),isSaved);
  }
  function read(){
    if(document.hidden||day===undefined)return;
    const prev=+get('last-read','0');
    if(prev===day)return;
    put('streak',prev===day-1?1+Number(get('streak','0')):1);put('last-read',day);
    show(selected);
  }
  let reading=false;
  new IntersectionObserver(entries=>{reading=entries[0].isIntersecting;if(reading)read()}).observe(one('#advice'));
  function tick(){
    const local=Date.now()+8*3600000,next=Math.floor(local/dayMs);
    if(day!==next){day=next;show(day);render()}
    if(reading)read();
    one('#timer').textContent=t('Tip baharu dalam |Next tip in ')+new Date(Math.ceil((dayMs-local%dayMs)/1000)*1000).toISOString().slice(11,19).replace(/^00:00:00$/,'24:00:00');
  }
  one('#today').onclick=()=>show(day);
  one('.controls button').onclick=()=>show(selected<=day-364?day:selected-1);
  one('.controls button:last-child').onclick=()=>show(selected>=day?day-364:selected+1);
  one('#save').onclick=()=>{
    const id=wrap(selected);
    if(saved.has(id))saved.delete(id);else saved.add(id);
    if(!put('saved',JSON.stringify([...saved])))notify('Disimpan sementara sahaja.|Saved for this session only.');
    show(selected);render();
  };
  one('#archive').onclick=()=>{
    library.hidden=!library.hidden;one('#archive').setAttribute('aria-expanded',!library.hidden);
    render();if(!library.hidden)search.focus();
  };
  one('#saved').onclick=()=>{onlySaved=!onlySaved;press(one('#saved'),onlySaved);render()};
  search.placeholder=t('Cari tip…|Search tips…');search.oninput=render;
  one('#results').onclick=e=>{
    const row=e.target.closest('button');if(!row)return;
    show(+row.dataset.day);one('#archive').click();one('#tips').scrollIntoView();one('#archive').focus({preventScroll:true});
  };
  async function share(native){
    const tip=tips[wrap(selected)],text='EditorLab Daily · '+tip.title+'\n'+tip.body;
    try{
      if(native&&navigator.share)return await navigator.share({title:'EditorLab Daily',text});
      await navigator.clipboard.writeText(text);notify(t(native?'Tip disalin untuk dikongsi.|Tip copied for sharing.':'Tip disalin.|Tip copied.'));
    }catch(error){if(error.name!=='AbortError')window.prompt(t('Salin tip|Copy tip'),text)}
  }
  one('#random').textContent=t('Kejutkan saya|Surprise me');
  one('#card').textContent=t('Kad tip|Tip card');
  one('#random').onclick=()=>{show(day-wrap(day-selected+1+Math.floor(Math.random()*364)));if(!matchMedia('(prefers-reduced-motion:reduce)').matches)one('.tip').animate([{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350})};
  one('#copy').onclick=()=>share(false);
  one('#share').onclick=()=>share(true);
  function visitTip(){
    const token=new URLSearchParams(location.search).get('tip');
    if(!token||!/^\d{1,3}$/.test(token)||+token<1||+token>365)return;
    show(day-wrap(day-(+token-1)));
  }
  window.dailyEntries=tips;
  tick();visitTip();setInterval(tick,1000);document.addEventListener('visibilitychange',tick);
}
async function storyCard(tip,date,h=1920){
  const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=h;
  const c=canvas.getContext('2d'),logo=new Image();logo.src=logoData;
  await Promise.all([document.fonts.ready,logo.decode()]);
  c.fillStyle='#0c0914';c.fillRect(0,0,1080,1920);
  const hue=[270,325,182,240,265,165,285,32][tip.cat];
  const glow=c.createRadialGradient(890,280,40,890,280,820);
  glow.addColorStop(0,'hsl('+hue+' 90% 53%)');glow.addColorStop(1,'transparent');
  c.fillStyle=glow;c.fillRect(0,0,1080,1920);
  for(let i=0;i<24;i++){
    c.beginPath();c.arc(890,300,100+13*i,0,2*Math.PI);
    c.strokeStyle='#ffffff30';c.stroke();
  }
  c.drawImage(logo,76,76,82,82);c.fillStyle='white';c.font='800 40px Manrope';c.fillText('EDITORLAB MY',180,133);
  c.font='400 94px Anton';c.fillText('EDITORLAB DAILY',76,h*.19+90);
  c.font='700 35px Manrope';c.fillStyle='#d9b6ff';c.fillText(tip.tag,76,h*.19+162,916);
  const start=h*.19+216;
  function typeset(scale,paint){
    let y=start;
    for(const [text,size,weight,ink] of [[tip.title,62,800,'white'],[tip.body,46,500,'#e8e4ef']]){
      c.font=weight+' '+size*scale+'px Manrope';c.fillStyle=ink;
      const lineHeight=size*scale*1.35;
      let line='';
      for(const word of text.split(' ')){
        if(line&&c.measureText(line+word).width>915){y+=lineHeight;if(paint)c.fillText(line,76,y,915);line=''}
        line+=word+' ';
      }
      y+=lineHeight;if(paint)c.fillText(line,76,y,915);y+=13;
    }
    return y;
  }
  let scale=1;while(typeset(scale,false)>h-225&&scale>.25)scale-=.025;
  typeset(scale,true);
  c.font='700 31px Manrope';c.fillText(date,76,h-146);c.fillText('BUILT FOR CREATORS.',76,h-82);
  if(location.protocol==='https:'&&onlineBuild){
    const code=qrcode(0,'M');code.addData(new URL('daily/',document.baseURI).href);code.make();
    const count=code.getModuleCount(),unit=Math.floor(184/(count+8));
    c.fillStyle='white';c.fillRect(820,h-217,(count+8)*unit,(count+8)*unit);c.fillStyle='#090710';
    for(let y=0;y<count;y++)for(let x=0;x<count;x++)if(code.isDark(y,x))c.fillRect(820+(x+4)*unit,h-217+(y+4)*unit,unit,unit);
  }
  exportCanvas(canvas,'EditorLab-Daily-'+(tip.id+1)+'-'+h+'.png');
}
