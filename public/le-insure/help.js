/* Help Center content: the FAQ, the Privacy Policy and the Terms & Conditions (source: "qna dll.md").
   Used by the Help Center page, the assistant chat, and the Terms / Privacy pop-ups (app.js).
   Topic:   [key, title EN, title ID, icon, isPolicyDocument, intro EN, intro ID]
   Article: [topic key, question EN, answer EN, question ID, answer ID, search words]. Answers are HTML. */
(function () {
  const p = (...xs) => xs.map((x) => "<p>" + x + "</p>").join("");
  const ul = (xs) => "<ul>" + xs.map((x) => "<li>" + x + "</li>").join("") + "</ul>";
  const ol = (xs) => "<ol>" + xs.map((x) => "<li>" + x + "</li>").join("") + "</ol>";
  const SIGN_EN = "<p><b>Le-Insure – Digital Protection for Your Rights &amp; Legacy</b></p>";
  const SIGN_ID = SIGN_EN;

  window.LE_HC_T = [
    ["acc", "Account & registration", "Akun dan registrasi", "i-user"],
    ["svc", "Le-Insure services", "Layanan Le-Insure", "i-shield"],
    ["clm", "Claims & payments", "Klaim dan pembayaran", "i-scale"],
    ["help", "Help & troubleshooting", "Bantuan dan kendala", "i-chat"],
    ["privacy", "Privacy Policy", "Kebijakan Privasi", "i-lock", 1,
      "How Le-Insure collects, uses, stores and protects your personal information when you use our services.",
      "Halaman ini menjelaskan bagaimana Le-Insure mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi pengguna saat menggunakan layanan yang tersedia."],
    ["terms", "Terms & Conditions", "Syarat dan Ketentuan", "i-doc", 1,
      "The rules, rights and obligations that apply when you access and use Le-Insure.",
      "Halaman ini menjelaskan aturan, hak, dan kewajiban pengguna dalam mengakses serta menggunakan layanan Le-Insure."],
  ];

  window.LE_HC = [
    /* ---------- A. Account and registration ---------- */
    ["acc", "How do I create a Le-Insure account?",
      p("Choose Register on the Le-Insure website, then enter your full name, email address, phone number and a password. After you register, you are asked to verify your account with an OTP code sent to your email or phone number."),
      "Bagaimana cara membuat akun Le-Insure?",
      p("Pengguna dapat membuat akun dengan memilih tombol Register pada website Le-Insure. Selanjutnya, pengguna perlu mengisi nama lengkap, alamat email, nomor telepon, dan kata sandi. Setelah proses pendaftaran, pengguna akan diminta melakukan verifikasi melalui kode OTP yang dikirimkan ke email atau nomor telepon."),
      ["register", "sign up", "create", "account", "daftar", "akun", "registrasi"]],
    ["acc", "What if I do not receive the verification code (OTP)?",
      p("Wait about one minute and check your email's spam folder. If the code still has not arrived, choose Resend, or switch to the other verification method on the same screen."),
      "Bagaimana jika saya tidak menerima kode verifikasi (OTP)?",
      p("Jika kode verifikasi belum diterima, pengguna disarankan menunggu sekitar satu menit dan memeriksa folder spam pada email. Jika kode masih belum diterima, pengguna dapat memilih opsi kirim ulang atau beralih menggunakan metode verifikasi lainnya yang tersedia."),
      ["code", "otp", "sms", "resend", "kode", "kirim ulang", "verifikasi"]],
    ["acc", "Why should I turn on two-factor authentication (2FA)?",
      p("Two-factor authentication adds an extra layer of security. Signing in then needs more than your password: you also confirm with a passkey or an authenticator app. This protects your account and personal documents if someone else learns your password."),
      "Mengapa saya perlu mengaktifkan autentikasi dua faktor (2FA)?",
      p("Autentikasi dua faktor memberikan lapisan keamanan tambahan pada akun pengguna. Dengan fitur ini, proses masuk tidak hanya membutuhkan kata sandi, tetapi juga verifikasi tambahan melalui passkey atau aplikasi autentikator. Hal ini membantu melindungi akun dan dokumen pribadi apabila kata sandi diketahui pihak lain."),
      ["2fa", "two-factor", "passkey", "authenticator", "dua faktor", "keamanan"]],
    ["acc", "What is e-KYC and why is it needed?",
      p("e-KYC is electronic identity verification using your KTP and a short face check. It is needed for certain services, such as booking a partner advocate, the Legal Protection Plan and LE-LEGACY emergency access."),
      "Apa itu e-KYC dan mengapa diperlukan?",
      p("e-KYC merupakan proses verifikasi identitas elektronik yang dilakukan menggunakan KTP dan pemeriksaan wajah singkat. Proses ini diperlukan untuk mengakses beberapa layanan tertentu, seperti pemesanan advokat mitra, Legal Protection Plan, dan akses darurat LE-LEGACY."),
      ["kyc", "e-kyc", "ktp", "face", "identity", "wajah", "identitas"]],

    /* ---------- B. Le-Insure services ---------- */
    ["svc", "Which services does Le-Insure offer?",
      p("Le-Insure offers Legal Check-up &amp; Education Hub, AI-assisted Contract Review, LE-DOCS, Legal Triage, Partner Advocate Referral, Legal Protection Plan, Case Tracker and LE-LEGACY. Together they help you prepare for, protect and manage your legal needs and important documents."),
      "Apa saja layanan yang tersedia di Le-Insure?",
      p("Le-Insure menyediakan beberapa layanan perlindungan digital, yaitu Legal Check-up &amp; Education Hub, AI-assisted Contract Review, LE-DOCS, Legal Triage, Partner Advocate Referral, Legal Protection Plan, Case Tracker, dan LE-LEGACY. Seluruh layanan tersebut dirancang untuk membantu pengguna mempersiapkan, melindungi, dan mengelola kebutuhan hukum serta dokumen penting mereka."),
      ["services", "features", "layanan", "fitur", "produk"]],
    ["svc", "What is LE-DOCS for, and are my documents safe?",
      p("LE-DOCS stores your important documents in one place. Documents are encrypted and shared only as you choose. Every share has a time limit and can be revoked in your privacy settings."),
      "Apa fungsi LE-DOCS dan apakah dokumen saya aman?",
      p("LE-DOCS merupakan layanan penyimpanan dokumen digital yang memungkinkan pengguna menyimpan dokumen penting dalam satu tempat. Dokumen dienkripsi dan hanya dapat dibagikan sesuai pilihan pengguna. Setiap akses berbagi dokumen memiliki batas waktu dan dapat dicabut melalui pengaturan privasi."),
      ["docs", "le-docs", "document", "secure", "safe", "dokumen", "aman"]],
    ["svc", "What does the Legal Protection Plan cover?",
      p("The Legal Protection Plan helps pay legal costs for certain disputes listed in the policy, such as employment, rental housing, consumer and digital transaction, and personal contract disputes. Coverage, benefit limits, exclusions and other terms follow the policy issued by the partner insurer."),
      "Apa yang ditanggung oleh Legal Protection Plan?",
      p("Legal Protection Plan membantu menanggung biaya hukum untuk sengketa tertentu yang tercantum dalam polis, seperti sengketa ketenagakerjaan, sewa hunian, transaksi konsumen dan digital, serta kontrak pribadi. Cakupan perlindungan, batas manfaat, pengecualian, dan ketentuan lainnya mengikuti polis yang diterbitkan oleh perusahaan asuransi mitra."),
      ["cover", "coverage", "lpp", "protection plan", "tanggung", "cakupan"]],
    ["svc", "Who issues the Legal Protection Plan policy?",
      p("The policy is issued by an OJK-licensed partner insurance company. The insurer is responsible for underwriting the risk and deciding claims. Le-Insure is the platform that helps you understand the service and prepare your claim."),
      "Siapa yang menerbitkan polis asuransi pada Legal Protection Plan?",
      p("Polis diterbitkan oleh perusahaan asuransi mitra yang memiliki izin OJK. Perusahaan asuransi tersebut bertanggung jawab atas penjaminan risiko dan keputusan klaim. Le-Insure berperan sebagai platform yang membantu pengguna memahami layanan dan mempersiapkan proses pengajuan klaim."),
      ["insurer", "ojk", "policy", "issue", "polis", "asuransi"]],
    ["svc", "How do I find an advocate through Le-Insure?",
      p("Open My Protection, then choose Find an Advocate. Search by legal field and location. The consultation fee is shown before you book."),
      "Bagaimana cara menemukan advokat melalui Le-Insure?",
      p("Pengguna dapat membuka menu My Protection, kemudian memilih Find an Advocate. Selanjutnya, pengguna dapat mencari advokat berdasarkan bidang permasalahan dan lokasi. Informasi biaya konsultasi akan ditampilkan sebelum pengguna melakukan pemesanan."),
      ["advocate", "lawyer", "find", "book", "advokat", "pengacara"]],
    ["svc", "Can LE-LEGACY make a will?",
      p("No. LE-LEGACY helps you manage information about your assets, heirs and emergency document access. A will or deed must still be made with a notary under the applicable law."),
      "Apakah LE-LEGACY dapat membuat surat wasiat?",
      p("Tidak. LE-LEGACY berfungsi untuk membantu pengguna mengelola informasi aset, ahli waris, dan akses dokumen dalam keadaan darurat. Pembuatan surat wasiat atau akta tetap harus dilakukan melalui notaris sesuai ketentuan hukum yang berlaku."),
      ["will", "legacy", "le-legacy", "notary", "wasiat", "notaris", "warisan"]],

    /* ---------- C. Claims and payments ---------- */
    ["clm", "How do I make a Legal Protection Plan claim?",
      p("Report a dispute that falls within your coverage through Le-Insure as soon as possible, and prepare the relevant supporting documents. The partner insurer then reviews the claim and decides on it under the policy terms."),
      "Bagaimana cara mengajukan klaim Legal Protection Plan?",
      p("Pengguna dapat melaporkan sengketa yang termasuk dalam cakupan perlindungan melalui Le-Insure sesegera mungkin. Pengguna perlu menyiapkan dokumen pendukung yang relevan. Selanjutnya, perusahaan asuransi mitra akan melakukan pemeriksaan dan menentukan keputusan klaim berdasarkan ketentuan polis."),
      ["claim", "make a claim", "klaim", "ajukan"]],
    ["clm", "What if my claim is declined?",
      p("You can ask the insurer to review its decision. If you are still not satisfied after that review, you can use the OJK consumer complaint service under its procedures."),
      "Bagaimana jika pengajuan klaim saya ditolak?",
      p("Pengguna dapat meminta perusahaan asuransi untuk meninjau kembali keputusan klaim. Apabila pengguna masih belum puas setelah proses peninjauan, pengguna dapat memanfaatkan layanan pengaduan konsumen OJK sesuai prosedur yang berlaku."),
      ["declined", "rejected", "complaint", "ditolak", "pengaduan", "banding"]],
    ["clm", "How much does Le-Insure cost?",
      p("Le-Insure has several plans:") +
        ul(["Basic: free.", "Plus: Rp29,000 per month.", "Employee Package: Rp15,000 per employee per month, paid by the employer."]) +
        p("Extra services, such as an advocate consultation, may be charged separately for the service you use."),
      "Berapa biaya penggunaan Le-Insure?",
      p("Le-Insure menyediakan beberapa pilihan paket layanan:") +
        ul(["Basic: Gratis.", "Plus: Rp29.000 per bulan.", "Employee Package: Rp15.000 per karyawan per bulan dan dibayarkan oleh perusahaan pemberi kerja."]) +
        p("Biaya layanan tambahan, seperti konsultasi advokat, dapat dikenakan secara terpisah sesuai layanan yang digunakan."),
      ["price", "cost", "plan", "pay", "payment", "harga", "biaya", "paket", "bayar"]],

    /* ---------- D. Help and troubleshooting ---------- */
    ["help", "What if I run into a problem using the Le-Insure website?",
      p("Visit the Help Center and look for a solution in the list of questions. If the problem is not solved, contact the Le-Insure support team through the channels on the Contact Support page."),
      "Bagaimana jika saya mengalami kendala saat menggunakan website Le-Insure?",
      p("Pengguna dapat mengunjungi halaman Help Center untuk mencari solusi melalui daftar pertanyaan yang tersedia. Jika kendala belum terselesaikan, pengguna dapat menghubungi tim dukungan Le-Insure melalui saluran komunikasi yang disediakan pada halaman Contact Support."),
      ["problem", "error", "issue", "trouble", "kendala", "masalah", "error"]],
    ["help", "How do I contact the Le-Insure support team?",
      p("Choose one of these channels:") +
        ul(["Live Chat: every day, 08:00–20:00 WIB.", "Email: we aim to reply within one working day.", "Phone: Monday–Friday, 09:00–17:00 WIB."]) +
        p("The official email address and phone number will be listed once Le-Insure confirms them."),
      "Bagaimana cara menghubungi tim dukungan Le-Insure?",
      p("Pengguna dapat memilih salah satu saluran komunikasi berikut:") +
        ul(["Live Chat: Setiap hari pukul 08.00–20.00 WIB.", "Email: Balasan ditargetkan dalam satu hari kerja.", "Telepon: Senin–Jumat pukul 09.00–17.00 WIB."]) +
        p("Informasi alamat email dan nomor telepon resmi akan dicantumkan setelah dikonfirmasi oleh pihak Le-Insure."),
      ["contact", "support", "email", "phone", "chat", "kontak", "dukungan", "telepon", "hubungi"]],
    ["help", "What if my question is not in the FAQ?",
      p("Contact the support team through the Contact Support page and describe your problem in full, so the team can help you properly."),
      "Bagaimana jika pertanyaan saya tidak ditemukan di halaman FAQ?",
      p("Jika pertanyaan atau permasalahan pengguna belum tersedia dalam daftar FAQ, pengguna dapat menghubungi tim dukungan melalui halaman Contact Support dengan menjelaskan kendala yang dialami secara lengkap agar tim dapat memberikan bantuan yang sesuai."),
      ["question", "faq", "not found", "pertanyaan", "tidak ditemukan"]],

    /* ---------- Privacy Policy ---------- */
    ["privacy", "1. Introduction",
      p("Le-Insure values the privacy and security of every user's information. This Privacy Policy explains how Le-Insure collects, uses, stores, manages and protects personal data when you visit the website or use our services.",
        "Le-Insure is a technology platform that provides digital protection, document management, access to partner advocates and legacy planning. Protecting personal data is therefore an essential part of how we run our services.",
        "By using Le-Insure, you are considered to have read and understood this Privacy Policy."),
      "1. Pendahuluan",
      p("Le-Insure menghargai privasi dan keamanan informasi setiap pengguna. Kebijakan Privasi ini menjelaskan bagaimana Le-Insure mengumpulkan, menggunakan, menyimpan, mengelola, dan melindungi data pribadi pengguna ketika mengakses website maupun menggunakan layanan yang tersedia.",
        "Le-Insure merupakan platform teknologi yang menyediakan layanan perlindungan digital, pengelolaan dokumen, akses ke advokat mitra, serta perencanaan warisan. Oleh karena itu, perlindungan terhadap data pribadi menjadi salah satu aspek penting dalam penyelenggaraan layanan kami.",
        "Dengan menggunakan layanan Le-Insure, pengguna dianggap telah membaca dan memahami ketentuan dalam Kebijakan Privasi ini."),
      ["privacy", "policy", "privasi", "kebijakan"]],
    ["privacy", "2. Information we collect",
      p("To provide our services, Le-Insure may collect the following information:") +
        p("<b>A. Personal identity information</b> that you give when you create an account or use a service:") +
        ul(["Full name.", "Email address.", "Phone number.", "Date of birth.", "Home address.", "Identity information needed for verification."]) +
        p("<b>B. Document information.</b> Le-Insure may process documents you upload through LE-DOCS or other features, such as:") +
        ul(["Identity card (KTP).", "Family card (KK).", "Agreements or contracts.", "Property and asset documents.", "Insurance documents.", "Family documents and information about heirs."]) +
        p("<b>C. Account and security information</b>, such as:") +
        ul(["Sign-in history.", "Devices used to access the account.", "Password and two-factor authentication settings.", "Identity verification status.", "Access permission and document sharing settings."]) +
        p("<b>D. Service usage information.</b> Le-Insure may collect information about how the platform is used to improve its quality, including feature usage, user feedback and anonymous usage data."),
      "2. Informasi yang Kami Kumpulkan",
      p("Dalam menyediakan layanan, Le-Insure dapat mengumpulkan beberapa jenis informasi berikut:") +
        p("<b>A. Informasi Identitas Pribadi</b>, yang diberikan pengguna ketika membuat akun atau menggunakan layanan, meliputi:") +
        ul(["Nama lengkap.", "Alamat email.", "Nomor telepon.", "Tanggal lahir.", "Alamat tempat tinggal.", "Informasi identitas yang diperlukan untuk proses verifikasi."]) +
        p("<b>B. Informasi Dokumen.</b> Le-Insure dapat memproses dokumen yang diunggah pengguna melalui layanan LE-DOCS maupun fitur lainnya, seperti:") +
        ul(["Kartu Tanda Penduduk (KTP).", "Kartu Keluarga (KK).", "Dokumen perjanjian atau kontrak.", "Dokumen properti dan aset.", "Dokumen asuransi.", "Dokumen keluarga dan informasi terkait ahli waris."]) +
        p("<b>C. Informasi Akun dan Keamanan</b> yang berkaitan dengan aktivitas dan keamanan akun, seperti:") +
        ul(["Informasi riwayat login.", "Perangkat yang digunakan untuk mengakses akun.", "Pengaturan kata sandi dan autentikasi dua faktor.", "Status verifikasi identitas.", "Pengaturan izin akses dan pembagian dokumen."]) +
        p("<b>D. Informasi Penggunaan Layanan.</b> Le-Insure dapat mengumpulkan informasi penggunaan platform untuk membantu meningkatkan kualitas layanan, termasuk aktivitas penggunaan fitur, masukan pengguna, serta data penggunaan anonim."),
      ["data", "collect", "information", "personal", "kumpulkan", "informasi", "data pribadi"]],
    ["privacy", "3. How we use personal data",
      p("Personal data is used to:") +
        ol(["Create, manage and maintain your account.", "Verify your identity through e-KYC.", "Provide document storage and management through LE-DOCS.", "Help you use Legal Triage and Partner Advocate Referral.", "Support your use of the Legal Protection Plan through the partner insurer.", "Manage asset, heir and emergency access information through LE-LEGACY.", "Tell you about account activity, reminders and service updates.", "Improve security and the quality of your experience.", "Respond to your questions, complaints and requests for help."]),
      "3. Tujuan Penggunaan Data Pribadi",
      p("Data pribadi pengguna digunakan untuk beberapa tujuan berikut:") +
        ol(["Membuat, mengelola, dan memelihara akun pengguna.", "Melakukan verifikasi identitas melalui proses e-KYC.", "Menyediakan layanan penyimpanan dan pengelolaan dokumen melalui LE-DOCS.", "Membantu pengguna mengakses layanan Legal Triage dan Partner Advocate Referral.", "Mendukung proses penggunaan Legal Protection Plan melalui perusahaan asuransi mitra.", "Mengelola informasi aset, ahli waris, dan akses darurat melalui LE-LEGACY.", "Memberikan informasi mengenai aktivitas akun, pengingat, dan pembaruan layanan.", "Meningkatkan keamanan serta kualitas pengalaman pengguna.", "Menanggapi pertanyaan, keluhan, dan permintaan bantuan dari pengguna."]),
      ["use", "purpose", "tujuan", "penggunaan"]],
    ["privacy", "4. Data storage and security",
      p("Le-Insure works to keep your personal information secure with protection measures suited to the platform. They include:") +
        ul(["<b>Document encryption:</b> documents stored in LE-DOCS are protected with encryption.", "<b>Two-factor authentication (2FA):</b> you can add protection with a passkey or an authenticator app.", "<b>Access management:</b> access to documents is given only to the people you choose and allow.", "<b>Account activity monitoring:</b> you can see your sign-in history and the devices that accessed your account.", "<b>Revoking permission:</b> you can revoke document sharing in your privacy settings."]) +
        p("Even with these measures, no storage or transmission system can guarantee absolute security."),
      "4. Penyimpanan dan Keamanan Data",
      p("Le-Insure berupaya menjaga keamanan informasi pribadi pengguna melalui penerapan langkah-langkah perlindungan yang sesuai dengan kebutuhan platform. Beberapa mekanisme keamanan yang dirancang dalam Le-Insure meliputi:") +
        ul(["<b>Enkripsi Dokumen:</b> Dokumen yang disimpan melalui LE-DOCS dilindungi menggunakan mekanisme enkripsi.", "<b>Autentikasi Dua Faktor (2FA):</b> Pengguna dapat mengaktifkan perlindungan tambahan melalui passkey atau aplikasi autentikator.", "<b>Pengelolaan Akses:</b> Akses terhadap dokumen dapat diberikan kepada pihak tertentu berdasarkan pilihan dan izin pengguna.", "<b>Pemantauan Aktivitas Akun:</b> Pengguna dapat melihat riwayat login dan perangkat yang mengakses akun.", "<b>Pencabutan Izin:</b> Pengguna dapat mencabut akses berbagi dokumen melalui pengaturan privasi."]) +
        p("Meskipun berbagai mekanisme keamanan diterapkan, tidak ada sistem penyimpanan maupun transmisi data yang dapat menjamin keamanan secara mutlak."),
      ["security", "storage", "encryption", "keamanan", "penyimpanan", "enkripsi"]],
    ["privacy", "5. Sharing information with third parties",
      p("Le-Insure does not share your personal information freely. Data is shared only as a service needs it, on a valid basis for processing, and with your permission where required. These parties may receive certain information:") +
        p("<b>A. Partner advocates</b> can access the documents you choose to share, to handle your case or consultation.") +
        p("<b>B. Partner notaries</b> can access LE-LEGACY information or documents when you ask for a notary referral.") +
        p("<b>C. Partner insurance companies</b> may receive the information needed to issue a policy, verify it, or review a Legal Protection Plan claim.") +
        p("<b>D. Supporting service providers.</b> Where needed, certain information may be processed by technology providers that support the platform, subject to the applicable data protection obligations."),
      "5. Pembagian Informasi kepada Pihak Ketiga",
      p("Le-Insure tidak membagikan seluruh informasi pribadi pengguna secara bebas kepada pihak lain. Pembagian data dilakukan sesuai kebutuhan layanan, dasar pemrosesan yang berlaku, dan izin pengguna apabila diperlukan. Pihak yang dapat memperoleh akses terhadap informasi tertentu meliputi:") +
        p("<b>A. Advokat Mitra.</b> Advokat mitra dapat mengakses dokumen yang dipilih dan dibagikan oleh pengguna untuk keperluan penanganan kasus atau konsultasi hukum.") +
        p("<b>B. Notaris Mitra.</b> Notaris mitra dapat mengakses informasi atau dokumen LE-LEGACY ketika pengguna meminta layanan rujukan notaris.") +
        p("<b>C. Perusahaan Asuransi Mitra.</b> Informasi yang diperlukan dapat disampaikan kepada perusahaan asuransi mitra untuk mendukung proses penerbitan polis, verifikasi, maupun pemeriksaan klaim Legal Protection Plan.") +
        p("<b>D. Penyedia Layanan Pendukung.</b> Apabila diperlukan, informasi tertentu dapat diproses oleh penyedia layanan teknologi yang mendukung operasional platform, dengan memperhatikan kewajiban perlindungan data yang berlaku."),
      ["share", "third party", "partner", "pihak ketiga", "berbagi", "mitra"]],
    ["privacy", "6. Your rights and control over personal data",
      p("Le-Insure gives you control over your personal information under the applicable laws. You can:") +
        ol(["<b>Access your data:</b> ask for information about, or a copy of, the personal data Le-Insure manages.", "<b>Correct your data:</b> ask us to correct personal information that is inaccurate.", "<b>Manage access permissions:</b> set document sharing for partner advocates and notaries.", "<b>Revoke permission:</b> stop someone's access to documents you shared, as far as the applicable rules allow.", "<b>Withdraw consent:</b> withdraw consent for processing based on consent, taking into account any consequences.", "<b>Delete your account:</b> ask for your account and related information to be deleted under the applicable rules."]) +
        p("Requests about personal data can be sent through Le-Insure's official support channels."),
      "6. Hak dan Kendali Pengguna atas Data Pribadi",
      p("Le-Insure memberikan kendali kepada pengguna untuk mengelola informasi pribadi mereka sesuai dengan ketentuan peraturan perundang-undangan yang berlaku. Pengguna dapat melakukan beberapa tindakan berikut:") +
        ol(["<b>Mengakses Data:</b> Meminta informasi atau salinan data pribadi yang dikelola oleh Le-Insure.", "<b>Memperbaiki Data:</b> Meminta koreksi terhadap informasi pribadi yang tidak akurat atau tidak sesuai.", "<b>Mengelola Izin Akses:</b> Mengatur izin berbagi dokumen kepada advokat maupun notaris mitra.", "<b>Mencabut Izin:</b> Menghentikan akses pihak tertentu terhadap dokumen yang sebelumnya dibagikan, sepanjang dapat dilakukan sesuai ketentuan yang berlaku.", "<b>Menarik Persetujuan:</b> Menarik persetujuan atas pemrosesan data yang didasarkan pada persetujuan, dengan memperhatikan konsekuensi yang mungkin timbul.", "<b>Menghapus Akun:</b> Mengajukan penghapusan akun dan informasi terkait sesuai ketentuan yang berlaku."]) +
        p("Permintaan terkait data pribadi dapat disampaikan melalui saluran dukungan resmi Le-Insure."),
      ["rights", "access", "correct", "delete", "consent", "hak", "hapus", "persetujuan", "uu pdp"]],
    ["privacy", "7. Data retention and deletion",
      p("Le-Insure keeps personal information for as long as needed for the purposes above, to provide the services and to meet applicable obligations.",
        "When you ask for your account to be deleted, your account information, documents and related service data are processed for deletion under the applicable procedure.",
        "Some information may still be kept where the law requires it or where it is needed to meet a legal obligation that still applies.",
        "Deleting your account is permanent and can mean losing access to your documents, case history and LE-LEGACY information stored in the account."),
      "7. Penyimpanan dan Penghapusan Data",
      p("Le-Insure menyimpan informasi pribadi selama diperlukan untuk memenuhi tujuan penggunaan data, menyediakan layanan, serta menjalankan kewajiban yang berlaku.",
        "Apabila pengguna mengajukan penghapusan akun, informasi akun, dokumen, dan data terkait layanan akan diproses untuk dihapus sesuai prosedur yang berlaku.",
        "Namun, informasi tertentu dapat tetap disimpan apabila diwajibkan oleh peraturan perundang-undangan atau diperlukan untuk memenuhi kewajiban hukum yang masih berlaku.",
        "Penghapusan akun merupakan tindakan permanen dan dapat menyebabkan pengguna kehilangan akses terhadap dokumen, riwayat kasus, serta informasi LE-LEGACY yang tersimpan dalam akun."),
      ["retention", "deletion", "delete account", "penghapusan", "hapus akun", "simpan"]],
    ["privacy", "8. Cookies and similar technologies",
      p("The Le-Insure website may use cookies or similar technologies to support website functions, keep your session, remember your preferences and improve your experience.",
        "You can manage cookies in your browser settings. Turning off some cookies may affect certain website functions."),
      "8. Cookie dan Teknologi Pendukung",
      p("Website Le-Insure dapat menggunakan cookie atau teknologi serupa untuk mendukung fungsi website, menjaga sesi pengguna, mengingat preferensi, serta meningkatkan pengalaman penggunaan platform.",
        "Pengguna dapat mengatur penggunaan cookie melalui pengaturan browser masing-masing. Namun, penonaktifan beberapa cookie dapat memengaruhi fungsi tertentu pada website."),
      ["cookie", "cookies", "session", "sesi", "browser"]],
    ["privacy", "9. Children's data",
      p("Le-Insure's services are intended for users with the capacity and authority to use them.",
        "If a child's personal information is processed through the platform, that processing must follow the rules on protecting children's data and the consent requirements for parents or guardians under the applicable regulations."),
      "9. Perlindungan Data Anak",
      p("Layanan Le-Insure ditujukan untuk pengguna yang memiliki kapasitas dan kewenangan yang sesuai untuk menggunakan layanan yang tersedia.",
        "Apabila terdapat informasi pribadi anak yang diproses melalui platform, pemrosesan tersebut harus mengikuti ketentuan perlindungan data anak dan persyaratan persetujuan orang tua atau wali sesuai peraturan yang berlaku."),
      ["child", "children", "minor", "parent", "anak", "orang tua", "wali"]],
    ["privacy", "10. Changes to this Privacy Policy",
      p("Le-Insure may update this Privacy Policy when features, services, operational needs or regulations change.",
        "Every change will be announced on the website or through Le-Insure's official channels. Please read the Privacy Policy again from time to time to stay up to date."),
      "10. Perubahan Kebijakan Privasi",
      p("Le-Insure dapat memperbarui Kebijakan Privasi ini apabila terdapat perubahan fitur, layanan, kebutuhan operasional, maupun peraturan perundang-undangan.",
        "Setiap perubahan akan diinformasikan melalui website atau saluran komunikasi resmi Le-Insure. Pengguna disarankan untuk membaca kembali Kebijakan Privasi secara berkala agar mengetahui ketentuan terbaru."),
      ["changes", "update", "perubahan", "pembaruan"]],
    ["privacy", "11. Contact us",
      p("If you have a question, complaint or request about how your personal data is handled, contact the Le-Insure team through the Contact Support page.",
        "Official contact details will be listed on the Le-Insure website once the operator confirms them.") + SIGN_EN +
        p("We are committed to earning your trust by handling personal information responsibly, transparently and securely."),
      "11. Hubungi Kami",
      p("Apabila pengguna memiliki pertanyaan, keluhan, atau permintaan terkait pengelolaan data pribadi, pengguna dapat menghubungi tim Le-Insure melalui halaman Contact Support.",
        "Informasi kontak resmi akan dicantumkan melalui website Le-Insure setelah dikonfirmasi oleh pihak pengelola.") + SIGN_ID +
        p("Kami berkomitmen untuk menjaga kepercayaan pengguna melalui pengelolaan informasi pribadi yang bertanggung jawab, transparan, dan memperhatikan keamanan data."),
      ["contact", "privacy question", "hubungi", "kontak"]],

    /* ---------- Terms & Conditions ---------- */
    ["terms", "1. Introduction",
      p("Welcome to Le-Insure.",
        "Le-Insure is a technology platform that provides digital protection through legal education, document management, access to partner advocates, legal cost protection through partner insurers, and legacy planning.",
        "These Terms &amp; Conditions set out the rights, obligations and rules that apply to every user who accesses and uses Le-Insure.",
        "By registering or using Le-Insure, you are considered to have read, understood and agreed to all of these terms."),
      "1. Pendahuluan",
      p("Selamat datang di Le-Insure.",
        "Le-Insure merupakan platform teknologi yang menyediakan layanan perlindungan digital melalui edukasi hukum, pengelolaan dokumen, akses ke advokat mitra, perlindungan biaya hukum melalui perusahaan asuransi mitra, serta perencanaan warisan.",
        "Syarat dan Ketentuan ini mengatur hak, kewajiban, serta aturan yang berlaku bagi setiap pengguna dalam mengakses dan menggunakan layanan Le-Insure.",
        "Dengan melakukan pendaftaran atau menggunakan layanan Le-Insure, pengguna dianggap telah membaca, memahami, dan menyetujui seluruh ketentuan yang tercantum dalam dokumen ini."),
      ["terms", "conditions", "syarat", "ketentuan"]],
    ["terms", "2. Registration and account management",
      p("To use Le-Insure, you need an account with the required information, such as your full name, email address, phone number and password. When using your account, you must:") +
        ol(["Give information that is correct and matches your identity.", "Keep your password and sign-in details confidential.", "Not share account access with others without a valid reason.", "Verify your account with an OTP code when asked.", "Turn on extra security such as two-factor authentication (2FA) to protect your account.", "Report suspicious activity or unauthorized use of your account right away."]) +
        p("Le-Insure provides electronic identity verification (e-KYC) using your KTP and a face check for certain services, including booking partner advocates, the Legal Protection Plan and LE-LEGACY."),
      "2. Pendaftaran dan Pengelolaan Akun",
      p("Untuk menggunakan layanan Le-Insure, pengguna perlu membuat akun dengan memberikan informasi yang diperlukan, seperti nama lengkap, alamat email, nomor telepon, dan kata sandi. Dalam menggunakan akun, pengguna wajib:") +
        ol(["Memberikan informasi yang benar dan sesuai dengan identitas pengguna.", "Menjaga kerahasiaan kata sandi dan informasi login.", "Tidak membagikan akses akun kepada pihak lain tanpa alasan yang sah.", "Melakukan verifikasi akun melalui kode OTP apabila diminta.", "Mengaktifkan fitur keamanan tambahan seperti autentikasi dua faktor (2FA) untuk meningkatkan perlindungan akun.", "Segera melaporkan apabila terdapat aktivitas mencurigakan atau penggunaan akun tanpa izin."]) +
        p("Le-Insure menyediakan proses verifikasi identitas elektronik (e-KYC) menggunakan KTP dan pemeriksaan wajah untuk layanan tertentu, termasuk pemesanan advokat mitra, Legal Protection Plan, dan LE-LEGACY."),
      ["registration", "account", "password", "pendaftaran", "akun", "kata sandi"]],
    ["terms", "3. User rights and obligations",
      p("<b>A. Your rights.</b> You have the right to:") +
        ol(["Use the services included in your chosen plan.", "Get information about features and terms of use.", "Store and manage documents in LE-DOCS within your plan's capacity.", "Set who your documents are shared with.", "Get legal information and education.", "Use the features to find partner advocates.", "Get information about the Legal Protection Plan and the claim process under the policy terms.", "Manage your information and personal data under the Le-Insure Privacy Policy."]) +
        p("<b>B. Your obligations.</b> You must:") +
        ol(["Use the services for their purpose and under Le-Insure's terms.", "Give correct, non-misleading information and documents.", "Make sure the documents you upload or share can be used lawfully.", "Keep your account and personal information secure.", "Not do anything that disrupts the system or harms other users.", "Respect the privacy and rights of others.", "Follow the service terms of partner advocates, notaries and insurers when you use their services."]),
      "3. Hak dan Kewajiban Pengguna",
      p("<b>A. Hak Pengguna.</b> Pengguna berhak untuk:") +
        ol(["Mengakses layanan sesuai dengan paket yang dipilih.", "Mendapatkan informasi mengenai fitur dan ketentuan penggunaan layanan.", "Menyimpan dan mengelola dokumen melalui LE-DOCS sesuai kapasitas paket.", "Mengatur izin berbagi dokumen kepada pihak lain.", "Mendapatkan akses informasi dan edukasi hukum.", "Menggunakan fitur yang tersedia untuk mencari advokat mitra.", "Memperoleh informasi mengenai Legal Protection Plan dan proses klaim sesuai ketentuan polis.", "Mengelola informasi dan data pribadi sesuai Kebijakan Privasi Le-Insure."]) +
        p("<b>B. Kewajiban Pengguna.</b> Pengguna wajib:") +
        ol(["Menggunakan layanan sesuai tujuan dan ketentuan Le-Insure.", "Memberikan informasi dan dokumen yang benar serta tidak menyesatkan.", "Memastikan bahwa dokumen yang diunggah atau dibagikan dapat digunakan secara sah.", "Menjaga keamanan akun dan informasi pribadi.", "Tidak melakukan tindakan yang dapat mengganggu sistem atau merugikan pengguna lain.", "Menghormati privasi dan hak pihak lain.", "Mematuhi ketentuan layanan dari mitra advokat, notaris, maupun perusahaan asuransi apabila menggunakan layanan mereka."]),
      ["rights", "obligations", "hak", "kewajiban"]],
    ["terms", "4. Terms for each service",
      p("Le-Insure offers several digital services you can use as needed.") +
        p("<b>A. Legal Check-up &amp; Education Hub.</b> Provides legal education and a general legal readiness check to help you understand your protection needs. The information is educational and does not replace professional legal consultation or advice.") +
        p("<b>B. AI-Assisted Contract Review.</b> Helps you do a first review of a contract with artificial intelligence (AI). AI results are for information only. Check them yourself, and ask an advocate if you need a professional legal opinion.") +
        p("<b>C. LE-DOCS.</b> A service for storing and managing digital documents. You are responsible for the documents you upload, including their authenticity, accuracy and your permission to share them. Documents are shared under your permission settings, and you can set how long access lasts and revoke it in the privacy features.") +
        p("<b>D. Legal Triage.</b> Helps you understand the category of your legal problem and the first steps you could consider. This is initial guidance; it is not a legal decision and does not replace consulting an advocate.") +
        p("<b>E. Partner Advocate Referral.</b> Helps you find partner advocates by field and location. You see the fee before you book; the advocate's fee is paid to that advocate under the booking terms. Legal services and case representation are the responsibility of the partner advocate who provides them.") +
        p("<b>F. Legal Protection Plan.</b> A legal cost protection product provided through an OJK-licensed partner insurer. Coverage may include employment, rental housing, consumer and digital transaction, and personal contract disputes under the policy. Benefits, limits, waiting periods, deductibles, exclusions and the claim process follow the policy issued by the partner insurer. Le-Insure does not carry insurance risk and has no authority to accept or decline claims.") +
        p("<b>G. Case Tracker.</b> Helps you follow the progress of your case through the status information on the platform. It is a monitoring tool and does not guarantee how long a case takes or its outcome.") +
        p("<b>H. LE-LEGACY.</b> Helps you manage information about your assets, beneficiaries and important documents for legacy planning. It is a tool for organizing information and preparing documents; it does not replace making a will or an official deed with a notary under the applicable law."),
      "4. Ketentuan Penggunaan Layanan",
      p("Le-Insure menyediakan beberapa layanan digital yang dapat digunakan sesuai kebutuhan pengguna.") +
        p("<b>A. Legal Check-up &amp; Education Hub.</b> Layanan ini menyediakan edukasi hukum dan pemeriksaan kesiapan hukum secara umum untuk membantu pengguna memahami kebutuhan perlindungan hukum. Informasi yang tersedia bersifat edukatif dan tidak menggantikan konsultasi atau nasihat hukum profesional.") +
        p("<b>B. AI-Assisted Contract Review.</b> Fitur ini membantu pengguna melakukan peninjauan awal terhadap dokumen kontrak dengan bantuan teknologi kecerdasan buatan (AI). Hasil analisis AI hanya bersifat informatif. Pengguna tetap perlu memeriksa kembali hasil tersebut dan dapat meminta penilaian advokat apabila membutuhkan pendapat hukum profesional.") +
        p("<b>C. LE-DOCS.</b> LE-DOCS merupakan layanan penyimpanan dan pengelolaan dokumen digital. Pengguna bertanggung jawab atas dokumen yang diunggah, termasuk keaslian, ketepatan informasi, serta izin untuk membagikannya kepada pihak lain. Dokumen dapat dibagikan berdasarkan pengaturan izin pengguna. Pengguna juga dapat mengatur masa berlaku akses dan mencabut izin berbagi melalui fitur privasi yang tersedia.") +
        p("<b>D. Legal Triage.</b> Legal Triage membantu pengguna memahami kategori permasalahan hukum dan menentukan langkah awal yang dapat dipertimbangkan. Informasi yang diberikan merupakan panduan awal dan tidak dapat dianggap sebagai keputusan hukum atau pengganti konsultasi dengan advokat.") +
        p("<b>E. Partner Advocate Referral.</b> Layanan ini membantu pengguna menemukan advokat mitra berdasarkan bidang keahlian dan lokasi. Pengguna dapat melihat informasi biaya sebelum melakukan pemesanan. Biaya jasa advokat dibayarkan kepada advokat yang bersangkutan sesuai ketentuan pemesanan. Layanan hukum dan pendampingan perkara menjadi tanggung jawab advokat mitra yang memberikan layanan tersebut.") +
        p("<b>F. Legal Protection Plan.</b> Legal Protection Plan merupakan produk perlindungan biaya hukum yang disediakan melalui perusahaan asuransi mitra berizin OJK. Cakupan perlindungan dapat meliputi sengketa ketenagakerjaan, sewa hunian, transaksi konsumen dan digital, serta kontrak pribadi sesuai ketentuan polis. Ketentuan mengenai manfaat, batas perlindungan, masa tunggu, risiko sendiri, pengecualian, dan proses klaim mengikuti polis yang diterbitkan oleh perusahaan asuransi mitra. Le-Insure tidak menanggung risiko asuransi dan tidak memiliki kewenangan untuk memutuskan penerimaan atau penolakan klaim.") +
        p("<b>G. Case Tracker.</b> Case Tracker membantu pengguna memantau perkembangan penanganan kasus melalui informasi status yang tersedia pada platform. Informasi tersebut digunakan sebagai sarana pemantauan dan tidak menjamin waktu penyelesaian maupun hasil akhir suatu perkara.") +
        p("<b>H. LE-LEGACY.</b> LE-LEGACY membantu pengguna mengelola informasi aset, penerima manfaat, dan dokumen penting untuk kebutuhan perencanaan warisan. Layanan ini merupakan sarana pengelolaan informasi dan persiapan dokumen. LE-LEGACY tidak menggantikan pembuatan surat wasiat atau akta resmi melalui notaris sesuai ketentuan hukum yang berlaku."),
      ["services", "contract review", "triage", "case tracker", "legacy", "layanan", "ketentuan layanan"]],
    ["terms", "5. Plans and fees",
      p("Le-Insure offers several plans with different features and fees.") +
        ol(["<b>Basic:</b> a free plan with the legal education hub, legal check-up, 1 GB of LE-DOCS storage and partner advocate referral paid per session.", "<b>Plus:</b> a Rp29,000 per month subscription with everything in Basic, AI-assisted contract review, 20 GB of LE-DOCS storage, document expiry reminders and basic LE-LEGACY features.", "<b>Employee Package:</b> Rp15,000 per employee per month, paid by the employer. It includes Plus, one 30-minute advocate consultation per year, legal education sessions and the option to add a group Legal Protection Plan."]) +
        p("Additional terms:") +
        ul(["Advocate and notary fees are set by each partner and shown before you book.", "Legal Protection Plan premiums are paid to the partner insurer.", "The Legal Protection Plan is a separate product that follows the insurer's launch terms and policy.", "Prices and features may be updated under the service policy in effect."]),
      "5. Paket Layanan dan Biaya",
      p("Le-Insure menyediakan beberapa pilihan paket layanan dengan fitur dan biaya yang berbeda.") +
        ol(["<b>Basic:</b> Paket gratis yang menyediakan akses ke pusat edukasi hukum, legal check-up, penyimpanan LE-DOCS sebesar 1 GB, dan rujukan advokat mitra dengan pembayaran per sesi.", "<b>Plus:</b> Paket berlangganan sebesar Rp29.000 per bulan yang mencakup seluruh fitur Basic, tinjauan kontrak berbantuan AI, penyimpanan LE-DOCS sebesar 20 GB, pengingat masa berlaku dokumen, dan fitur dasar LE-LEGACY.", "<b>Employee Package:</b> Paket untuk karyawan dengan biaya Rp15.000 per karyawan per bulan yang dibayarkan oleh pemberi kerja. Paket ini mencakup fitur Plus, satu konsultasi advokat selama 30 menit per tahun, sesi edukasi hukum, dan pilihan penambahan Legal Protection Plan grup."]) +
        p("Ketentuan tambahan:") +
        ul(["Biaya advokat dan notaris ditentukan oleh masing-masing mitra dan ditampilkan sebelum pengguna melakukan pemesanan.", "Premi Legal Protection Plan dibayarkan kepada perusahaan asuransi mitra.", "Legal Protection Plan merupakan produk terpisah yang mengikuti ketentuan peluncuran dan polis perusahaan asuransi.", "Informasi harga dan fitur dapat diperbarui sesuai kebijakan layanan yang berlaku."]),
      ["plans", "fees", "price", "basic", "plus", "employee", "paket", "biaya", "harga"]],
    ["terms", "6. Third-party partners",
      p("To run its services, Le-Insure works with:") +
        ol(["OJK-licensed insurance companies that issue policies and decide claims.", "Partner advocates who provide consultations and legal services.", "Partner notaries who make deeds, including documents related to wills.", "Employers that provide the Employee Package to their staff."]) +
        p("Each partner is responsible for the services it provides, within its authority and the applicable rules.",
          "Le-Insure is a technology platform that helps connect you with these partners; it does not take over each partner's professional responsibility."),
      "6. Ketentuan Mitra Pihak Ketiga",
      p("Dalam menjalankan layanannya, Le-Insure bekerja sama dengan beberapa pihak, antara lain:") +
        ol(["Perusahaan asuransi berizin OJK yang menerbitkan polis dan menangani keputusan klaim.", "Advokat mitra yang memberikan konsultasi dan layanan hukum.", "Notaris mitra yang menangani pembuatan akta, termasuk dokumen terkait wasiat.", "Pemberi kerja yang menyediakan Employee Package bagi karyawan."]) +
        p("Setiap mitra bertanggung jawab atas layanan yang diberikan sesuai kewenangan dan ketentuan yang berlaku.",
          "Le-Insure berperan sebagai platform teknologi yang membantu menghubungkan pengguna dengan mitra terkait dan tidak mengambil alih tanggung jawab profesional masing-masing mitra."),
      ["partners", "third party", "insurer", "notary", "mitra", "pihak ketiga"]],
    ["terms", "7. Limitation of liability",
      p("Le-Insure is a technology platform, not the direct provider of every professional service on it. Therefore:") +
        ol(["Le-Insure is not an insurance company and does not carry insurance risk.", "Le-Insure does not give professional legal advice directly.", "Le-Insure does not guarantee the success of insurance claims or the outcome of cases.", "AI analysis may have limitations and needs to be checked.", "Insurance claim decisions are made by the partner insurer.", "Legal consultation and representation are the responsibility of the partner advocate.", "Official deeds, including wills, are made by a notary under the applicable law."]) +
        p("Le-Insure works to keep the platform reliable and available, but does not guarantee that every feature is always accessible without interruption."),
      "7. Batasan Tanggung Jawab",
      p("Pengguna memahami bahwa Le-Insure merupakan platform teknologi dan bukan penyedia langsung seluruh layanan profesional yang tersedia di dalamnya. Oleh karena itu:") +
        ol(["Le-Insure tidak bertindak sebagai perusahaan asuransi dan tidak menanggung risiko asuransi.", "Le-Insure tidak memberikan nasihat hukum profesional secara langsung.", "Le-Insure tidak menjamin keberhasilan klaim asuransi maupun hasil penanganan perkara.", "Hasil analisis AI dapat memiliki keterbatasan dan perlu diperiksa kembali.", "Keputusan klaim asuransi berada pada kewenangan perusahaan asuransi mitra.", "Layanan konsultasi dan pendampingan hukum menjadi tanggung jawab advokat mitra.", "Pembuatan akta resmi, termasuk surat wasiat, dilakukan oleh notaris sesuai ketentuan hukum."]) +
        p("Le-Insure berupaya menjaga kualitas dan ketersediaan platform, tetapi tidak menjamin bahwa seluruh fitur selalu dapat diakses tanpa gangguan."),
      ["liability", "responsibility", "guarantee", "tanggung jawab", "jaminan"]],
    ["terms", "8. Data security and privacy",
      p("Your use of Le-Insure is also subject to the Privacy Policy.",
        "Some services need personal data and documents to be collected and processed for the platform to work.",
        "You control document access, including giving and revoking sharing permission to the people involved.",
        "Le-Insure works to protect your information with the security measures available and manages data under the applicable personal data protection rules.",
        "More about how data is collected, used, stored and managed is in the Privacy Policy."),
      "8. Keamanan dan Privasi Data",
      p("Penggunaan Le-Insure juga tunduk pada Kebijakan Privasi yang berlaku.",
        "Pengguna memahami bahwa penggunaan beberapa layanan memerlukan pengumpulan dan pemrosesan data pribadi maupun dokumen untuk menjalankan fungsi platform.",
        "Pengguna memiliki kendali terhadap pengaturan akses dokumen, termasuk pemberian dan pencabutan izin berbagi kepada pihak yang berkepentingan.",
        "Le-Insure berupaya melindungi informasi pengguna melalui mekanisme keamanan yang tersedia dan mengelola data sesuai ketentuan perlindungan data pribadi yang berlaku.",
        "Informasi lebih lanjut mengenai pengumpulan, penggunaan, penyimpanan, dan pengelolaan data dapat dibaca pada halaman Kebijakan Privasi."),
      ["security", "privacy", "data", "keamanan", "privasi"]],
    ["terms", "9. Prohibited use",
      p("You must not:") +
        ol(["Use Le-Insure for fraud or any unlawful activity.", "Give false information or use someone else's identity without permission.", "Upload documents that violate the rights or privacy of others.", "Access other users' accounts or documents without permission.", "Damage, disrupt or try to gain unauthorized access to the platform.", "Spread viruses, malware or other harmful programs through the services.", "Use the services in ways that could harm Le-Insure, its partners or other users."]) +
        p("Le-Insure may take the necessary action if it finds signs that these terms have been broken."),
      "9. Larangan Penggunaan Layanan",
      p("Pengguna dilarang:") +
        ol(["Menggunakan Le-Insure untuk melakukan penipuan atau aktivitas yang melanggar hukum.", "Memberikan informasi palsu atau menggunakan identitas orang lain tanpa izin.", "Mengunggah dokumen yang melanggar hak atau privasi pihak lain.", "Mengakses akun dan dokumen pengguna lain tanpa izin.", "Merusak, mengganggu, atau mencoba memperoleh akses tidak sah terhadap sistem platform.", "Menyebarkan virus, malware, atau program berbahaya melalui layanan.", "Menggunakan layanan untuk tujuan yang dapat merugikan Le-Insure, mitra, maupun pengguna lainnya."]) +
        p("Le-Insure dapat mengambil tindakan yang diperlukan apabila ditemukan indikasi pelanggaran terhadap ketentuan ini."),
      ["prohibited", "fraud", "misuse", "larangan", "dilarang", "penipuan"]],
    ["terms", "10. Intellectual property",
      p("Every part of the Le-Insure platform, including the logo, design, interface, text and other digital material, is the intellectual property of Le-Insure or of the party that holds the rights to it.",
        "You may not copy, change, reproduce or distribute these elements for commercial purposes without permission from the rights holder.",
        "Personal documents you upload remain yours or belong to their lawful owner."),
      "10. Hak Kekayaan Intelektual",
      p("Seluruh elemen platform Le-Insure, termasuk logo, desain, tampilan antarmuka, teks, dan materi digital lainnya merupakan bagian dari kekayaan intelektual Le-Insure atau pihak yang memiliki hak atas materi tersebut.",
        "Pengguna tidak diperkenankan menyalin, mengubah, memperbanyak, atau mendistribusikan elemen tersebut untuk kepentingan komersial tanpa izin dari pihak yang berwenang.",
        "Dokumen pribadi yang diunggah pengguna tetap menjadi hak pengguna atau pemilik sah dokumen tersebut."),
      ["intellectual property", "copyright", "logo", "hak cipta", "kekayaan intelektual"]],
    ["terms", "11. Account suspension and deletion",
      p("Le-Insure may limit or suspend an account if it finds activity that breaks these terms, threatens platform security or is against the law.",
        "You can also ask for your account to be deleted in your account settings or through the support channels.",
        "Deleting your account can mean losing access to your LE-DOCS documents, case information, LE-LEGACY data and other account information.",
        "Deletion can be permanent. Data is still managed and deleted in line with any retention the law requires."),
      "11. Penangguhan dan Penghapusan Akun",
      p("Le-Insure dapat membatasi atau menangguhkan akses akun apabila ditemukan aktivitas yang melanggar Syarat dan Ketentuan, mengganggu keamanan platform, atau bertentangan dengan hukum yang berlaku.",
        "Pengguna juga dapat mengajukan penghapusan akun melalui pengaturan akun atau saluran dukungan yang tersedia.",
        "Pengguna perlu memahami bahwa penghapusan akun dapat mengakibatkan hilangnya akses terhadap dokumen LE-DOCS, informasi kasus, data LE-LEGACY, dan informasi akun lainnya.",
        "Penghapusan akun dapat bersifat permanen. Pengelolaan dan penghapusan data tetap memperhatikan kewajiban penyimpanan yang diwajibkan oleh hukum."),
      ["suspend", "suspension", "delete account", "tangguh", "hapus akun", "penangguhan"]],
    ["terms", "12. Changes to these Terms",
      p("Le-Insure may update or change these Terms &amp; Conditions to keep up with changes in its services, operational needs or the law.",
        "Every change will be announced on the website or through Le-Insure's official channels. Please check this page from time to time for the latest terms."),
      "12. Perubahan Syarat dan Ketentuan",
      p("Le-Insure dapat memperbarui atau mengubah Syarat dan Ketentuan untuk menyesuaikan perkembangan layanan, kebutuhan operasional, maupun ketentuan hukum yang berlaku.",
        "Setiap perubahan akan diinformasikan melalui website atau saluran komunikasi resmi Le-Insure. Pengguna disarankan untuk memeriksa halaman ini secara berkala agar mengetahui ketentuan terbaru."),
      ["changes", "update", "perubahan"]],
    ["terms", "13. Governing law and dispute resolution",
      p("These Terms &amp; Conditions are governed by the laws of the Republic of Indonesia.",
        "If a disagreement arises about the use of Le-Insure, you and Le-Insure will first try to resolve it through communication and deliberation.",
        "If that does not lead to an agreement, the disagreement may be resolved through legal channels under the applicable laws and regulations."),
      "13. Hukum yang Berlaku dan Penyelesaian Sengketa",
      p("Syarat dan Ketentuan ini tunduk pada hukum yang berlaku di Republik Indonesia.",
        "Apabila terjadi perselisihan terkait penggunaan layanan Le-Insure, pengguna dan pihak Le-Insure akan mengupayakan penyelesaian terlebih dahulu melalui komunikasi dan musyawarah.",
        "Apabila penyelesaian tersebut tidak mencapai kesepakatan, perselisihan dapat diselesaikan melalui mekanisme hukum sesuai ketentuan peraturan perundang-undangan yang berlaku."),
      ["law", "dispute", "governing", "hukum", "sengketa", "perselisihan"]],
    ["terms", "14. Information and help",
      p("If you have questions, need an explanation, or want to raise a complaint about the services or these Terms &amp; Conditions, contact the Le-Insure team through the Contact Support page.",
        "Official contact details will be provided on the Le-Insure website once the operator confirms them.") + SIGN_EN +
        p("By accessing and using Le-Insure, you confirm that you have read, understood and agreed to the Terms &amp; Conditions in effect."),
      "14. Informasi dan Bantuan",
      p("Apabila pengguna memiliki pertanyaan, membutuhkan penjelasan, atau ingin menyampaikan keluhan terkait penggunaan layanan maupun Syarat dan Ketentuan ini, pengguna dapat menghubungi tim Le-Insure melalui halaman Contact Support.",
        "Informasi kontak resmi akan disediakan melalui website Le-Insure setelah dikonfirmasi oleh pihak pengelola.") + SIGN_ID +
        p("Dengan mengakses dan menggunakan layanan Le-Insure, pengguna menyatakan telah membaca, memahami, dan menyetujui Syarat dan Ketentuan yang berlaku."),
      ["help", "complaint", "contact", "bantuan", "keluhan"]],
  ];
})();
