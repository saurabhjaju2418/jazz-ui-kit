/* Jazz UI Kit — public entry.
   CSS (import once, in this order):
     import "jazz-ui-kit/tokens.css";
     import "jazz-ui-kit/themes.css";
     import "jazz-ui-kit/components.css";
     import "jazz-ui-kit/variants.css"; // variant pack (login/themes/dashboard/…)
     import "jazz-ui-kit/aurora.css"; // Aurora Login animation
     import "jazz-ui-kit/login-animations.css"; // Animated Login pack
     import "jazz-ui-kit/agent-flow.css"; // Agent Flow pack
   Mode + theme: <html data-theme="dark|day|system" data-jk-theme="sapphire">
   (44 themes: 14 gem, 10 material, 20 scene — see src/themes.ts) */

export {
  Scene, Container, Shell, Card, Reading, Divider, Kbd,
  Nav, Sidebar, Dock, Hero, Footer,
  Button, IconButton, Pill, Badge, Chip, Avatar, AvatarGroup,
  Field, Input, Textarea, Select, Checkbox, Radio, Switch, Slider,
  SearchInput, SegmentedControl, ThemeSwitch, GemPicker, ThemePicker, LanguagePicker,
  FileUpload, Rating, GEMS,
  Table, Stat, ChartBars, DonutChart, List, Timeline,
  KanbanCard, KanbanColumn, KanbanBoard, PricingCard, CalendarChip,
  Breadcrumb, Pagination, Stepper, Tabs, Accordion,
  Modal, Drawer, Toast, Alert, Progress, Skeleton, Spinner, EmptyState,
  Tooltip, Popover, Menu, CommandPalette,
  /* expansion pack (+48) */
  SkipLink, TextLink, ButtonGroup, PasswordInput, OtpInput, DateInput,
  TimeInput, QuantityStepper, ValidationSummary, Carousel, Calendar,
  DataGrid, FileManager, ChatThread, VideoPlayer, AudioPlayer,
  MapPlaceholder, CodeBlock, DiffViewer, TreeView, SplitPane,
  ResizablePanel, ContextMenu, Combobox, MultiSelect, TagInput,
  ColorPicker, DualRangeSlider, Countdown, Marquee, Testimonial, Faq,
  NewsletterForm, AuthForm, CheckoutForm, Invoice, ProfileCard,
  NotificationCenter, ActivityFeed, Leaderboard, WeatherWidget,
  MusicCard, Banner, CookieConsent, BackToTop, ScrollProgress,
  ImageGallery, Lightbox,
  /* liquid-glass-ui compatibility */
  GlassShell, GlassCard, GlassNav, GlassDock, GlassButton, GlassPill,
  GlassInput, GlassModal, GlassToast,
} from "./components";
export type {
  CardProps, NavItem, SidebarSection, DockItem, ButtonProps,
  IconButtonProps, InputProps, TextareaProps, SelectProps, SliderProps,
  Theme, Gem, ThemePickerProps, TableColumn, ListItemData, MenuItemData, CommandItemData,
  ModalProps, GlassCardProps, GlassNavItem, GlassDockItem,
  GlassButtonProps, GlassInputProps, GlassModalProps,
  /* expansion pack types */
  OptionData, FieldError, TextLinkProps, PasswordInputProps,
  CarouselSlide, DataGridColumn, FileItem, ChatMessage, VideoPlayerProps,
  MapPin, DiffLine, TreeNode, NewsletterValues, AuthValues,
  CheckoutValues, InvoiceItem, NotificationItem, ActivityItem,
  LeaderboardEntry, WeatherPeriod, GalleryImage,
} from "./components";
export {
  LOCALES, LANGUAGE_PICKER_OPTIONS, DEFAULT_LOCALE, I18N_STORAGE_KEY,
  RTL_LOCALES, isLocaleCode, localeInfo, dirForLocale, isRTL, applyLocale,
  messages, interpolate, t, createTranslator, createI18n, localeJsonLoader,
} from "./i18n";
export type {
  Locale, LocaleCode, LocaleInfo, Direction, MessageKey, MessageCatalog,
  MessageParams, I18n, I18nOptions,
} from "./i18n";
export { I18nProvider, useI18n } from "./use-i18n";
export type { UseI18n } from "./use-i18n";
export { JAZZ_THEMES, JAZZ_THEME_IDS, applyJazzTheme } from "./themes";
export type { JazzTheme, JazzThemeId, JazzThemeCategory, JazzThemeMode } from "./themes";

export { safeUrl, escapeHtml } from "./security";

/* variant pack (+52): login, theme pickers, dashboard widgets, header,
   footer, sidebar, navbar, breadcrumbs, animation presets */
export {
  Reveal, Stagger, HoverLift, PageTransition, AnimatedBackground,
  LoginSplit, LoginGlassCard, LoginOtp, LoginSocial, LoginMagicLink,
  LoginBiometric, LoginMinimal, LoginAnimated,
  ThemePickerList, ThemePickerDock, ThemePickerFloating, ThemePreviewCard,
  ThemeSwitcherBar,
  StatCard, KpiCard, ChartWidget, ActivityWidget, TableWidget, MapWidget,
  CalendarWidget, ProgressWidget, QuickActions,
  HeaderSimple, HeaderGlass, HeaderCentered, HeaderWithSearch, HeaderAnnouncement,
  FooterSimple, FooterColumns, FooterGlass, FooterNewsletter, FooterMinimal,
  SidebarCollapsed, SidebarFloating, SidebarGlass, SidebarTree, SidebarProfile,
  NavbarPill, NavbarGlass, NavbarMegaMenu, NavbarMobileDrawer, BottomNav,
  BreadcrumbPill, BreadcrumbGlass, BreadcrumbDropdown, BreadcrumbSteps,
  BreadcrumbBack, VARIANT_CATEGORIES,
} from "./variants";
export type {
  RevealPreset, LoginVariantProps, SocialProvider, ThemeVariantProps,
  WidgetProps, QuickAction, HeaderVariantProps, FooterColumn,
  FooterVariantProps, SidebarVariantProps, NavbarVariantProps,
  MegaMenuGroup, Crumb, BreadcrumbVariantProps,
} from "./variants";

/* aurora pack (+2): living aurora background + reactive login */
export { AuroraBackground, AuroraLogin } from "./aurora";
export type { AuroraState, AuroraBackgroundProps, AuroraLoginProps, AuroraLoginLabels } from "./aurora";

/* animated login pack (+7): fingerprint OTP, morph button, torch halo,
   lamp pull, glass parallax, wave labels, electric border */
export {
  OtpFingerprintLogin, PasswordMorphLogin, TorchHaloLogin, LampPullLogin,
  GlassParallaxLogin, WaveLabelLogin, ElectricBorderLogin,
  passwordStrength, LOGIN_ANIMATION_NAMES,
} from "./login-animations";
export type {
  LoginAnimState, LoginAnimLabels, AnimatedLoginProps, OtpFingerprintLoginProps,
} from "./login-animations";

/* agent flow pack (+10): human-approved AI agent pipeline visuals */
export {
  AgentFlowCanvas, StagePill, AgentGroupCard, KnowledgePanel, StyleMeter,
  EditorTimeline, ApprovalCard, UploadRail, StatusTerminal, PauseGuardrails,
  AGENT_FLOW_NAMES,
} from "./agent-flow";
export type {
  AgentStatus, SubAgent, AgentStage, AgentFlowCanvasProps, StagePillProps,
  AgentGroupCardProps, KnowledgePanelProps, StyleMeterProps, EditorTimelineProps,
  ApprovalCardProps, UploadRailProps, StatusTerminalProps, PauseGuardrailsProps,
} from "./agent-flow";

export { useDropdownDismiss } from "./dismiss";
