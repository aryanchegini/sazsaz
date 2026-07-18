// Bağlama (saz) setup copy — Ostad's "Professionally Prepared Bağlamas" text.
// Kept in one place, keyed by language, so a future EN/FA/TR language switcher (v2)
// is a drop-in: add a `tr`/`fa` block and read the active locale's key.
// Shown short on the catalogue page and full on saz product pages — see BaglamaSetup.astro.

export interface BaglamaSetupCopy {
  short: string;
  full: string[]; // one entry per paragraph
}

export const baglamaSetup: Record<string, BaglamaSetupCopy> = {
  en: {
    short:
      "Every bağlama I sell is personally inspected and set up in my workshop before it's listed: quality strings, frets adjusted for accurate intonation, pegs eased for smooth tuning, and the bridge checked. With over 20 years restoring string instruments and violin-making training in Cambridge, I prepare each one to play its best from the first note.",
    full: [
      'A good instrument is more than the name on its label. What truly matters is how it has been prepared before it reaches the player.',
      'Every bağlama offered here is personally inspected and set up in my workshop before it is made available. With more than 20 years of experience repairing and restoring string instruments, together with violin-making training in Cambridge, I approach each instrument as a luthier rather than simply a seller.',
      'Each bağlama is carefully checked and adjusted: factory strings are replaced with quality strings, the frets are positioned for accurate intonation, the tuning pegs are adjusted for smooth and reliable tuning, and the bridge is inspected and replaced where needed. The instrument is then fully tuned, tested, and ready to play.',
      'Many instruments are sold exactly as they leave the factory. I believe every instrument deserves individual attention before it reaches its new owner. My goal is simply an instrument that feels comfortable, sounds its best, and inspires confidence from the very first note.',
    ],
  },

  // tr: Ostad's two Turkish versions, parked verbatim for the v2 language switcher.
  // `short` = the "Sattığımız her bağlama…" version, `full` = the "Usta Tarafından
  // Hazırlanmış Bağlamalar" version (paragraph-split to match the `full: string[]` shape).
  tr: {
    short:
      "Sattığımız her bağlama, size ulaşmadan önce özenle kontrol edilir ve profesyonel olarak ayarlanır. 20 yılı aşkın telli çalgı tamir ve restorasyon deneyimimiz ile Cambridge'de aldığımız keman yapımı eğitiminin birikimini her enstrümana yansıtıyoruz. Fabrika çıkışındaki teller kaliteli tellerle değiştirilir, perdeler doğru entonasyon için hassas şekilde ayarlanır, burgular rahat akort edilecek şekilde düzenlenir ve gerekirse eşik değiştirilir. Piyasadaki birçok bağlama kutudan çıktığı hâliyle satılır. Biz ise her enstrümanın profesyonel bir kurulumdan geçmesi gerektiğine inanıyoruz. Böylece elinize geçen bağlama daha rahat çalınır, akordu daha iyi korur ve ilk andan itibaren keyifle çalmaya hazır olur.",
    full: [
      'İyi bir enstrümanı belirleyen yalnızca üzerindeki marka değildir. Asıl farkı yaratan, çalgının müzisyene ulaşmadan önce nasıl hazırlandığıdır.',
      'Burada satışa sunulan her bağlama, atölyemde şahsen kontrol edilir ve profesyonel olarak ayarlanır. 20 yılı aşkın telli çalgı tamir ve restorasyon deneyimim ile Cambridge’de aldığım keman yapımı eğitiminin sağladığı birikim sayesinde, her enstrümana bir satıcı gözüyle değil, bir luthier gözüyle yaklaşıyorum.',
      'Her bağlamanın telleri gerektiğinde kaliteli tellerle değiştirilir, perdeleri doğru entonasyon sağlayacak şekilde hassas olarak ayarlanır, burguları rahat ve güvenilir akort için düzenlenir, eşiği kontrol edilir ve gerekirse yenisiyle değiştirilir. Son olarak enstrüman akort edilir, çalınarak test edilir ve yeni sahibine hazır hâlde teslim edilir.',
      'Benim için amaç sadece bir enstrüman satmak değil; elinize aldığınız andan itibaren keyifle çalabileceğiniz, güven veren ve uzun yıllar size eşlik edecek bir bağlama sunmaktır.',
    ],
  },

  // fa: TODO — add Farsi before any language switcher ships (Farsi parity required on a Persian site).
};
