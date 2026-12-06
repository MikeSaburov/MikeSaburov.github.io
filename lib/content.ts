/**
 * Единственное место, где живут тексты и данные сайта.
 * Правило: компоненты не содержат захардкоженных строк — всё берётся отсюда.
 * Так правка контента не превращается в правку вёрстки.
 */

export const site = {
  name: "Михаил Сабуров",
  shortName: "Сабуров",
  initials: "МС",
  title: "Системный администратор / DevOps",
  tagline: "Информационная безопасность и ИТ-инфраструктура — с 2008 года",
  city: "Южно-Сахалинск",
  email: "saburov1985@gmail.com",
  github: "https://github.com/MikeSaburov",
  githubLabel: "github.com/MikeSaburov",
  /** Год начала работы в ИТ — первая должность, декабрь 2008 */
  careerStartYear: 2008,
  /**
   * Публичная версия резюме: без телефона, только почта и GitHub.
   * Файл кладётся в public/resume.pdf на этапе 4. Пока его нет,
   * кнопка скачивания не отображается, чтобы не вести на битую ссылку.
   */
  resumeUrl: "/resume.pdf",
} as const;

export const hero = {
  status: "OPEN TO WORK",
  offer:
    "Инженер с опытом защиты корпоративной инфраструктуры (152-ФЗ, СКУД, видеонаблюдение), администрирования Linux-серверов, настройки сетей и контейнеризации. Строю отказоустойчивые системы и автоматизирую рутину.",
  facts: [
    { label: "локация", value: "Южно-Сахалинск" },
    { label: "в ИТ", value: "с 2008" },
    { label: "формат", value: "удалённо / гибрид" },
  ],
} as const;

export const nav = [
  { href: "#profile", label: "Профиль" },
  { href: "#telemetry", label: "Телеметрия" },
  { href: "#stack", label: "Стек" },
  { href: "#projects", label: "Проекты" },
  { href: "#experience", label: "Опыт" },
  { href: "#contact", label: "Контакты" },
] as const;

export type NavItem = (typeof nav)[number];

/**
 * Сценарий терминала на первом экране.
 * Имена и статусы контейнеров — реальные, с домашнего мини-ПК:
 * workout-home и menu развёрнуты в Docker, базы живут рядом с ними.
 * Это воспроизведение записанной сессии, а не живой мониторинг.
 */
export const terminal = {
  host: "mike@ubuntu-node",
  caption: "воспроизведение сессии с домашнего сервера",
  steps: [
    {
      cmd: "whoami",
      output: ["Mikhail Saburov | InfoSec & DevOps Engineer"],
    },
    {
      cmd: "ss -tulpn | grep LISTEN",
      output: [
        "tcp   LISTEN 0  4096   0.0.0.0:22    0.0.0.0:*   sshd",
        "tcp   LISTEN 0  511    0.0.0.0:80    0.0.0.0:*   nginx",
        "tcp   LISTEN 0  511    0.0.0.0:443   0.0.0.0:*   nginx",
      ],
    },
    {
      cmd: "systemctl status nginx --no-pager | head -4",
      output: [
        "● nginx.service - A high performance web server",
        "     Loaded: loaded (/lib/systemd/system/nginx.service; enabled)",
        "     Active: active (running) since Sat 2026-11-29 21:12:40 +11",
        "   Main PID: 812 (nginx)",
      ],
    },
    {
      cmd: 'docker ps --format "table {{.Names}}\t{{.Status}}"',
      output: [
        "NAMES              STATUS",
        "workout-db         Up 12 days (healthy)",
        "workout-home-app   Up 12 days",
        "menu-db            Up 3 days (healthy)",
        "menu-app           Up 3 days",
      ],
    },
    {
      cmd: "openssl x509 -in /etc/nginx/ssl/home-lab.pem -noout -dates",
      output: [
        "notBefore=Nov 15 09:12:00 2026 GMT",
        "notAfter=Feb 12 09:12:00 2027 GMT",
      ],
    },
    {
      cmd: "uptime -p",
      output: ["up 12 days, 4 hours"],
    },
  ],
} as const;

export type TerminalStep = (typeof terminal.steps)[number];

/**
 * Телеметрия.
 * ВАЖНО: значения статические. Это демонстрация интерфейса мониторинга,
 * а не живой сбор данных — блок честно подписан «демо-данные».
 */
export const telemetry = {
  label: "SYS.TELEMETRY // 02",
  title: "Сетевой мониторинг и телеметрия",
  description:
    "Как я смотрю на инфраструктуру: состояние узлов, задержка, открытые порты и сертификаты — на одном экране.",
  demoNote: "демо-данные · не живой мониторинг",
  nodes: [
    {
      id: "GW-01",
      name: "Gateway / Router DNS",
      detail: "Keenetic · 192.168.1.1",
      value: "1.1 ms",
      state: "online" as const,
    },
    {
      id: "NODE-01",
      name: "Ubuntu Mini-PC",
      detail: "192.168.1.100 · 16 ГБ RAM",
      value: "0.4 ms",
      state: "online" as const,
    },
    {
      id: "PROXY-01",
      name: "Nginx Reverse Proxy",
      detail: "443 · TLS 1.3",
      value: "1.8 ms",
      state: "online" as const,
    },
    {
      id: "TUN-01",
      name: "Encrypted Tunnel",
      detail: "защита канала · 152-ФЗ",
      value: "Active",
      state: "online" as const,
    },
  ],
  chart: {
    label: "SYS.LOAD // 24H",
    title: "Загрузка узла за 24 часа",
    unit: "%",
    // 24 точки — по одной на час. Ровный фон с двумя всплесками:
    // обновление контейнеров и ночной бэкап.
    series: [12, 11, 10, 10, 9, 9, 10, 14, 22, 19, 16, 15, 18, 24, 21, 17, 16, 15, 14, 13, 12, 11, 10, 9],
    min: 0,
    max: 30,
    peakLabel: "пик: обновление контейнеров",
  },
  checks: [
    { label: "TLS", value: "Let's Encrypt · 74 дн", state: "ok" as const },
    { label: "UFW", value: "22 / 80 / 443", state: "ok" as const },
    { label: "Docker", value: "4 контейнера", state: "ok" as const },
    { label: "Backup", value: "pg_dump · 02:30", state: "ok" as const },
  ],
} as const;

/**
 * Стек. Четыре модуля: так recruiter читает за 10 секунд,
 * что именно я умею, а не простыню из 40 технологий.
 */
export const stack = {
  label: "MOD.STACK // 03",
  title: "Стек и навыки",
  description:
    "Четыре направления, в которых работаю каждый день. Без «знаю всё»: ниже — то, что делал руками.",
  modules: [
    {
      id: "MOD.01",
      title: "Информационная безопасность",
      summary:
        "Защита персональных данных и инженерно-техническая защита объектов: от требований закона до приёмки работ подрядчика.",
      tags: [
        "152-ФЗ",
        "256-ФЗ",
        "InfoWatch TM 7",
        "DLP",
        "СКУД",
        "Видеонаблюдение",
        "Паспорта безопасности",
        "Аудит",
      ],
    },
    {
      id: "MOD.02",
      title: "Сети и ОС",
      summary:
        "Проектирование и эксплуатация сетей: адресация, VLAN, маршрутизация, VPN и оптические линии между зданиями.",
      tags: [
        "Linux (Ubuntu, Astra)",
        "Windows Server",
        "MikroTik",
        "Cisco",
        "Ubiquiti",
        "VLAN trunk/access",
        "VPN / GRE",
        "Nginx",
      ],
    },
    {
      id: "MOD.03",
      title: "DevOps и автоматизация",
      summary:
        "Контейнеризация, конфигурация и наблюдаемость: сервисы поднимаются одной командой, состояние видно на графиках.",
      tags: [
        "Docker / Compose",
        "Ansible",
        "Bash",
        "Git",
        "CI/CD",
        "Zabbix",
        "WikiJS",
        "IPAM",
      ],
    },
    {
      id: "MOD.04",
      title: "Веб-инфраструктура и AI-инструменты",
      summary:
        "Понимаю, как устроено приложение, и умею довести его до сервера: сборка, база, прокси, домен, HTTPS.",
      tags: [
        "Next.js",
        "React",
        "PostgreSQL",
        "REST API",
        "Деплой",
        "LLM-ассистенты",
        "Документация",
      ],
    },
  ],
} as const;

/**
 * Проекты. Только то, что действительно развёрнуто или пишется сейчас.
 */
export const projects = {
  label: "MOD.PROJECTS // 04",
  title: "Проекты и HomeLab",
  description:
    "Два проекта, на которых отлаживаю то, что потом применяю на работе: сеть, контейнеры, прокси, HTTPS.",
  items: [
    {
      id: "PROJ.01",
      name: "HomeLab & Local Infrastructure",
      host: "home.lan",
      status: "в эксплуатации",
      description:
        "Домашний сервер на мини-ПК с Ubuntu: локальные имена .lan через DNS роутера, nginx как единственный вход, приложения и базы изолированы в Docker. UFW пускает только 80 и 443, порты приложений слушают лишь loopback.",
      highlights: [
        "Сеть: DNS на Keenetic, имена home.lan / workout.lan",
        "Доступ: nginx → приложение, снаружи ничего лишнего",
        "HTTPS: локальный CA mkcert, редирект с 80 на 443",
        "Данные: PostgreSQL в volume, порт наружу не отдаётся",
      ],
      tags: ["Ubuntu", "Docker", "Nginx", "DNS", "TLS", "UFW", "Bash"],
      chain: "телефон → DNS → nginx:443 → контейнер → PostgreSQL",
    },
    {
      id: "PROJ.02",
      name: "Workout Tracker",
      host: "workout.lan",
      status: "в эксплуатации",
      description:
        "Веб-приложение для учёта тренировок и прогресса: вход по PIN, журнал подходов, графики. Прототип собран с помощью AI-инструментов, дальше — обычная разработка и эксплуатация. Рядом в работе семейное меню с дневником веса.",
      highlights: [
        "Стек: Next.js, PostgreSQL, Drizzle ORM",
        "Запуск: Docker Compose, миграции при старте",
        "Доступ: HTTPS и вход по PIN, данные не выходят из дома",
        "Дальше: бэкап базы и обновление без простоя",
      ],
      tags: ["Next.js", "PostgreSQL", "Docker", "Self-Hosted", "Linux"],
      chain: "браузер → nginx → app:3045 → db:5432",
    },
  ],
} as const;

/**
 * Опыт работы — от текущего места к первому.
 * Формулировки сверены с резюме: без округлений в свою пользу.
 */
export const experience = {
  label: "LOG.EXPERIENCE // 05",
  title: "Опыт работы",
  description:
    "От обслуживания институтской сети до защиты инфраструктуры в ТЭК — с 2008 года. Ниже — только то, за что отвечал лично.",
  items: [
    {
      id: "LOG.01",
      company: "РусГазШельф",
      city: "Южно-Сахалинск",
      role: "Главный специалист группы по корпоративной безопасности",
      period: "авг 2025 — сейчас",
      duration: "1 г 4 мес",
      current: true,
      points: [
        "Обеспечение безопасности персональных данных и конфиденциальной информации: требования, контроль, отчётность.",
        "Внедрение Litoria Desktop 2 и организация защищённой передачи данных по 152-ФЗ.",
        "Администрирование DLP-системы InfoWatch Traffic Monitor 7 (сертификат вендора, 2025).",
        "Администрирование СКУД и системы видеонаблюдения.",
      ],
      tags: ["152-ФЗ", "InfoWatch TM 7", "Litoria", "СКУД", "Видеонаблюдение"],
    },
    {
      id: "LOG.02",
      company: "Сахалинский Агропромышленный Парк",
      city: "Южно-Сахалинск",
      role: "Инженер-программист",
      period: "май 2024 — июль 2025",
      duration: "1 г 3 мес",
      current: false,
      points: [
        "Спроектировал и собрал сеть площадки с нуля: ~10 подсетей, маршрутизация, VLAN, адресация; объединил здания оптикой.",
        "Поднял VPN на MikroTik и GRE-туннель между филиалами, основной и резервный каналы в интернет.",
        "Развернул Zabbix, WikiJS, IPAM, IP-телефонию; вёл AD/DNS/DHCP, VMmanager, СХД Infortrend, ICS L-1.",
        "Документация L2/L3, бюджет ИТ и закупки, парк из 30 ПК и 10 МФУ.",
      ],
      tags: ["MikroTik", "VLAN", "Zabbix", "VMmanager", "AD/DNS/DHCP", "ICS L-1"],
    },
    {
      id: "LOG.03",
      company: "ННК-Сахалинморнефтегаз",
      city: "Южно-Сахалинск",
      role: "Ведущий специалист отдела организации охраны объектов",
      period: "авг 2017 — май 2024",
      duration: "6 лет 10 мес",
      current: false,
      points: [
        "Инженерно-техническая защита 119 объектов в Сахалинской области и Хабаровском крае.",
        "Бюджеты, планы закупок, технические задания, договоры; руководство подрядчиками и приёмка работ.",
        "Проекты: модернизация центрального офиса (~500 м²), НПС «Лазарево», ПСП «Сахалин-1».",
        "256-ФЗ: независимая оценка объектов, паспорта безопасности, сертификаты ключей ЭП.",
      ],
      tags: ["СКУД", "Периметр", "256-ФЗ", "Бюджет", "Закупки"],
    },
    {
      id: "LOG.04",
      company: "Институт геологии и геофизики ДВО РАН",
      city: "Южно-Сахалинск",
      role: "Старший инженер группы ИТ",
      period: "март 2010 — июль 2017",
      duration: "7 лет 5 мес",
      current: false,
      points: [
        "ИТ-обеспечение института: ~120 пользователей, серверы Windows и Linux, сети, видеонаблюдение.",
        "Проектирование и прокладка сетей, обслуживание ПК, сопровождение ПО и периферии.",
        "Защита ИСПДн, тестирование систем, сайт института и система приёма заявок.",
      ],
      tags: ["Windows Server", "Linux", "Сети", "ИСПДн"],
    },
  ],
} as const;

/**
 * Контакты. Телефона нет намеренно: публичная страница индексируется,
 * а для отклика достаточно почты и GitHub.
 */
export const contacts = {
  label: "SYS.CONTACTS // 06",
  title: "Контакты",
  description:
    "Открыт к предложениям по инфраструктуре, DevOps и информационной безопасности. Отвечаю в течение дня.",
  facts: [
    { label: "локация", value: "Южно-Сахалинск" },
    { label: "формат", value: "удалённо / гибрид / офис" },
    { label: "ответ", value: "в течение дня" },
    { label: "резюме", value: "PDF · краткое резюме" },
  ],
} as const;
