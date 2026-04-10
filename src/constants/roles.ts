export interface RoleConfig {
  name: string;
  emoji: string;
  image: string;
  allowMultipleBranches: boolean;
  requiresSportRole: boolean;
  requiresSkillLevel: boolean;
  requiresCardInfo: boolean;
}

export interface RoleGroup {
  title: string;
  description: string;
  roles: RoleConfig[];
}

export const ACCOUNT_ROLES: Record<string, RoleGroup> = {
  commercial: {
    title: 'Ticari Roller',
    description: 'İşletme ve gelir odaklı',
    roles: [
      { name: 'Kulüp Yöneticisi', emoji: '🏢', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Federasyon/Lig Yöneticisi', emoji: '🏛️', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Spor Ajansı/Ajan', emoji: '💼', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Sponsorluk Koordinatörü', emoji: '🤝', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Marka/Pazarlama Yöneticisi', emoji: '📈', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Kontrat Müzakerecisi', emoji: '📝', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Finans Yöneticisi', emoji: '💰', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Spor Muhasebecisi', emoji: '📊', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Bilet Satış Temsilcisi', emoji: '🎫', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Etkinlik Koordinatörü', emoji: '🎪', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Turnuva Direktörü', emoji: '🏆', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Tesis/Stadyum Operasyon Yöneticisi', emoji: '🏟️', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Sponsorluk Yöneticisi', emoji: '🤝', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Malzeme Mühendisi', emoji: '⚙️', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Malzeme Yöneticisi', emoji: '📦', image: 'https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Spor Finans ve İşletme Profesyonelleri', emoji: '💼', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true },
      { name: 'Sponsorluk Ajansı/Temsilcisi', emoji: '🏢', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: true }
    ]
  },
  user: {
    title: 'Kullanıcı Roller',
    description: 'Spor ve hizmet alanında aktif',
    roles: [
      { name: 'Sporcu (Athlete)', emoji: '🏃', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: false, requiresSportRole: true, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Baş Antrenör', emoji: '📋', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: false, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Yardımcı Antrenör', emoji: '📝', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: false, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Gözlemci (Scout)', emoji: '👁️', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Hakem', emoji: '⚖️', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Jüri Üyesi', emoji: '🧑‍⚖️', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Fizyoterapist', emoji: '💆', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Hekimi', emoji: '🩺', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Beslenme Uzmanı', emoji: '🥗', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Psikoloğu', emoji: '🧠', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Performans Analisti/Spor İstatistikçisi', emoji: '📊', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Kişisel Antrenör/Kondisyon Koçu', emoji: '💪', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Egzersiz Fizyoloğu', emoji: '🫀', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Kinezolog', emoji: '🦴', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spiker (Spor Spikeri)', emoji: '🎙️', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Yayıncısı (play‑by‑play anlatıcı)', emoji: '🎧', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Yazarı/Muhabiri', emoji: '✍️', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Editörü', emoji: '📰', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Fotoğrafçı/Kameraman', emoji: '📸', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Sosyal Medya Yöneticisi', emoji: '📱', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Halkla İlişkiler Uzmanı', emoji: '🗣️', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Taraftar (seyirci)', emoji: '👏', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Maskot/Cheerleader', emoji: '🦁', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Gönüllü ve Destek Personeli', emoji: '🤝', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Bilimcisi/Data Analisti', emoji: '🔬', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false },
      { name: 'Spor Kulübü Eğitmeni/Öğretmen', emoji: '🏫', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: true, requiresCardInfo: false },
      { name: 'Topluluk Programı Koordinatörü', emoji: '🌍', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', allowMultipleBranches: true, requiresSportRole: false, requiresSkillLevel: false, requiresCardInfo: false }
    ]
  }
};

export const SPORT_ROLES: Record<string, { name: string; emoji: string; dynamicFields?: { label: string; options: string[] } }[]> = {
  MMA: [
    { name: 'Striker', emoji: '⚔️' },
    { name: 'Wrestler', emoji: '🤼' },
    { name: 'BJJ Specialist', emoji: '🧠' },
    { name: 'All-Rounder', emoji: '🔄' },
  ],
  Boxing: [
    { name: 'Out-Boxer', emoji: '🥊' },
    { name: 'Slugger', emoji: '🥊' },
    { name: 'Counter Puncher', emoji: '🥊' },
    { name: 'Pressure Fighter', emoji: '🥊' },
  ],
  Kickboxing: [
    { name: 'Kicker', emoji: '🥋' },
    { name: 'Clinch Fighter', emoji: '🥋' },
    { name: 'Boxer-Style', emoji: '🥋' },
    { name: 'All-Round Striker', emoji: '🥋' },
  ],
  BJJ: [
    { name: 'Guard Player', emoji: '🥋' },
    { name: 'Top Controller', emoji: '🥋' },
    { name: 'Submission Hunter', emoji: '🥋' },
    { name: 'Sweeper', emoji: '🥋' },
  ],
  Wrestling: [
    { name: 'Takedown Specialist', emoji: '🤼' },
    { name: 'Top Control', emoji: '🤼' },
    { name: 'Defensive (Sprawl)', emoji: '🤼' },
    { name: 'Chain Wrestler', emoji: '🤼' },
  ],
  Judo: [
    { name: 'Throw Specialist', emoji: '🥋' },
    { name: 'Grip Fighter', emoji: '🥋' },
    { name: 'Counter Thrower', emoji: '🥋' },
    { name: 'Newaza', emoji: '🥋' },
  ],
  Taekwondo: [
    { name: 'Speed Fighter', emoji: '🥋' },
    { name: 'Point Fighter', emoji: '🥋' },
    { name: 'Counter Fighter', emoji: '🥋' },
    { name: 'Distance Controller', emoji: '🥋' },
  ],
  Karate: [
    { name: 'Speed Fighter', emoji: '🥋' },
    { name: 'Point Fighter', emoji: '🥋' },
    { name: 'Counter Fighter', emoji: '🥋' },
    { name: 'Distance Controller', emoji: '🥋' },
  ],
  KungFu: [
    { name: 'Form Fighter', emoji: '🥋' },
    { name: 'Sanda Fighter', emoji: '🥋' },
    { name: 'Acrobatic Fighter', emoji: '🥋' },
    { name: 'Traditionalist', emoji: '🥋' },
  ],
  Capoeira: [
    { name: 'Ginga Master', emoji: '🤸' },
    { name: 'Acrobatic Fighter', emoji: '🤸' },
    { name: 'Deception Fighter', emoji: '🤸' },
    { name: 'Flow Fighter', emoji: '🤸' },
  ],
  Football: [
    { name: 'Kaleci', emoji: '⚽' },
    { name: 'Defans', emoji: '⚽' },
    { name: 'Orta Saha', emoji: '⚽' },
    { name: 'Forvet', emoji: '⚽' },
  ],
  Basketball: [
    { name: 'Point Guard', emoji: '🏀' },
    { name: 'Shooting Guard', emoji: '🏀' },
    { name: 'Small Forward', emoji: '🏀' },
    { name: 'Power Forward', emoji: '🏀' },
    { name: 'Center', emoji: '🏀' },
  ],
  Tennis: [
    { name: 'Baseline Player', emoji: '🎾' },
    { name: 'Serve & Volley', emoji: '🎾' },
    { name: 'All-Court Player', emoji: '🎾' },
  ],
  Volleyball: [
    { name: 'Pasör', emoji: '🏐' },
    { name: 'Smaçör', emoji: '🏐' },
    { name: 'Libero', emoji: '🏐' },
    { name: 'Orta Oyuncu', emoji: '🏐' },
  ],
  Swimming: [
    { name: 'Sprint Yüzücü', emoji: '🏊' },
    { name: 'Dayanıklılık Yüzücüsü', emoji: '🏊' },
    { name: 'Teknik Yüzücü', emoji: '🏊' },
  ],
  Fitness: [
    { name: 'Strength Trainer', emoji: '🏋️' },
    { name: 'Bodybuilder', emoji: '🏋️' },
    { name: 'Crossfit Athlete', emoji: '🏋️' },
    { name: 'Functional Athlete', emoji: '🏋️' },
  ],
  Cricket: [
    { name: 'Batsman', emoji: '🏏' },
    { name: 'Bowler', emoji: '🏏' },
    { name: 'All-Rounder', emoji: '🏏' },
    { name: 'Wicket-Keeper', emoji: '🏏' },
  ],
  Rugby: [
    { name: 'Forward', emoji: '🏉' },
    { name: 'Back', emoji: '🏉' },
    { name: 'Scrum-half', emoji: '🏉' },
    { name: 'Fly-half', emoji: '🏉' },
  ],
  'Table Tennis': [
    { name: 'Attacker', emoji: '🏓' },
    { name: 'Defender', emoji: '🏓' },
    { name: 'All-Rounder', emoji: '🏓' },
  ],
  Badminton: [
    { name: 'Singles Player', emoji: '🏸' },
    { name: 'Doubles Specialist', emoji: '🏸' },
    { name: 'Mixed Doubles', emoji: '🏸' },
  ],
  Baseball: [
    { name: 'Pitcher', emoji: '⚾' },
    { name: 'Catcher', emoji: '⚾' },
    { name: 'Infielder', emoji: '⚾' },
    { name: 'Outfielder', emoji: '⚾' },
  ],
  Golf: [
    { name: 'Pro Golfer', emoji: '⛳' },
    { name: 'Amateur Golfer', emoji: '⛳' },
    { name: 'Caddie', emoji: '⛳' },
  ],
  Athletics: [
    { name: 'Sprinter', emoji: '🏃' },
    { name: 'Long Distance Runner', emoji: '🏃' },
    { name: 'Jumper', emoji: '🏃' },
    { name: 'Thrower', emoji: '🏃' },
  ],
  Gymnastics: [
    { name: 'Artistic Gymnast', emoji: '🤸' },
    { name: 'Rhythmic Gymnast', emoji: '🤸' },
    { name: 'Trampoline Gymnast', emoji: '🤸' },
  ],
  Cycling: [
    { name: 'Road Cyclist', emoji: '🚴' },
    { name: 'Mountain Biker', emoji: '🚴' },
    { name: 'Track Cyclist', emoji: '🚴' },
    { name: 'BMX Rider', emoji: '🚴' },
  ],
  IceHockey: [
    { name: 'Forward', emoji: '🏒' },
    { name: 'Defenseman', emoji: '🏒' },
    { name: 'Goaltender', emoji: '🏒' },
  ],
  'American Football': [
    { name: 'Quarterback', emoji: '🏈' },
    { name: 'Running Back', emoji: '🏈' },
    { name: 'Wide Receiver', emoji: '🏈' },
    { name: 'Lineman', emoji: '🏈' },
    { name: 'Linebacker', emoji: '🏈' },
    { name: 'Defensive Back', emoji: '🏈' },
  ],
  Esports: [
    { name: 'Pro Player', emoji: '🎮' },
    { name: 'Streamer', emoji: '🎮' },
    { name: 'Coach/Analyst', emoji: '🎮' },
    { name: 'Shoutcaster', emoji: '🎮' },
  ],
};
