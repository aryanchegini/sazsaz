// Bağlama (saz) setup copy — Ostad's "Professionally Prepared Bağlamas" text.
// Kept in one place, keyed by language, so a future EN/FA/TR language switcher (v2)
// is a drop-in: add a `tr`/`fa` block and read the active locale's key.
// Shown short on the catalogue page and full on saz product pages — see BaglamaSetup.astro.

export interface BaglamaSetupCopy {
  short: string[]; // one entry per paragraph — the version shown on saz product pages
  full: string[];  // Ostad's longer original, parked for a future workshop/about page
}

export const baglamaSetup: Record<string, BaglamaSetupCopy> = {
  en: {
    short: [
      "Every bağlama I sell is personally inspected and set up in my workshop before it's listed: factory strings replaced with quality strings, frets positioned for accurate intonation, tuning pegs adjusted for smooth and reliable tuning, and the bridge checked and replaced where needed. It leaves fully tuned and tested.",
      'Many instruments are sold exactly as they leave the factory. With more than 20 years repairing and restoring string instruments, and violin-making training in Cambridge, I approach each one as a luthier rather than a seller — so that it feels comfortable, sounds its best, and inspires confidence from the very first note.',
    ],
    // Ordered concrete-first: a buyer skimming a product page reads one line, so the
    // setup work leads, the credentials follow, and the philosophy closes.
    full: [
      'Every bağlama here is inspected and set up in my workshop before sale: factory strings replaced with quality strings, frets positioned for accurate intonation, tuning pegs adjusted for smooth and reliable tuning, and the bridge checked and replaced where needed. It leaves fully tuned and tested.',
      'More than 20 years repairing and restoring string instruments, together with violin-making training in Cambridge — I approach each one as a luthier rather than a seller.',
      'Many instruments are sold exactly as they leave the factory. I believe each one deserves individual attention first, so that it feels comfortable, sounds its best, and inspires confidence from the very first note.',
    ],
  },

  // tr: Ostad's two Turkish versions, parked verbatim for the v2 language switcher.
  // `short` = the "Sattığımız her bağlama…" version, `full` = the "Usta Tarafından
  // Hazırlanmış Bağlamalar" version (paragraph-split to match the `full: string[]` shape).
  tr: {
    short: [
      "Sattığımız her bağlama, size ulaşmadan önce özenle kontrol edilir ve profesyonel olarak ayarlanır. 20 yılı aşkın telli çalgı tamir ve restorasyon deneyimimiz ile Cambridge'de aldığımız keman yapımı eğitiminin birikimini her enstrümana yansıtıyoruz. Fabrika çıkışındaki teller kaliteli tellerle değiştirilir, perdeler doğru entonasyon için hassas şekilde ayarlanır, burgular rahat akort edilecek şekilde düzenlenir ve gerekirse eşik değiştirilir. Piyasadaki birçok bağlama kutudan çıktığı hâliyle satılır. Biz ise her enstrümanın profesyonel bir kurulumdan geçmesi gerektiğine inanıyoruz. Böylece elinize geçen bağlama daha rahat çalınır, akordu daha iyi korur ve ilk andan itibaren keyifle çalmaya hazır olur.",
    ],
    full: [
      'İyi bir enstrümanı belirleyen yalnızca üzerindeki marka değildir. Asıl farkı yaratan, çalgının müzisyene ulaşmadan önce nasıl hazırlandığıdır.',
      'Burada satışa sunulan her bağlama, atölyemde şahsen kontrol edilir ve profesyonel olarak ayarlanır. 20 yılı aşkın telli çalgı tamir ve restorasyon deneyimim ile Cambridge’de aldığım keman yapımı eğitiminin sağladığı birikim sayesinde, her enstrümana bir satıcı gözüyle değil, bir luthier gözüyle yaklaşıyorum.',
      'Her bağlamanın telleri gerektiğinde kaliteli tellerle değiştirilir, perdeleri doğru entonasyon sağlayacak şekilde hassas olarak ayarlanır, burguları rahat ve güvenilir akort için düzenlenir, eşiği kontrol edilir ve gerekirse yenisiyle değiştirilir. Son olarak enstrüman akort edilir, çalınarak test edilir ve yeni sahibine hazır hâlde teslim edilir.',
      'Benim için amaç sadece bir enstrüman satmak değil; elinize aldığınız andan itibaren keyifle çalabileceğiniz, güven veren ve uzun yıllar size eşlik edecek bir bağlama sunmaktır.',
    ],
  },
};
