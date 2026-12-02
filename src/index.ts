// A4ui — public entry point.
//
// Components are extracted incrementally from the source project
// (sonora precision/alfredorust/solid/src/components). As each lands under
// src/ui/ or src/layout/, re-export it here. See CLAUDE.md → "Extraction plan".
//
// Consumers import the styles once (tokens + motion) and the components:
//   import '@a4ui/core/styles.css'
//   import { Button, Card, Modal } from '@a4ui/core'

export const A4UI_VERSION = '0.43.1'

// Helpers (src/lib) — generic, framework-level utilities.
export { cn } from './lib/cn'
export { useTheme, toggleTheme, setTheme, storedTheme, applyTheme, toggled, type Theme } from './lib/theme'
export { useEffects, isCalm, setEffects } from './lib/effects'
export {
  prefersReducedMotion,
  motionReduced,
  useMotionForced,
  setMotionForced,
  createCountUp,
  animateIn,
  revealOnScroll,
  // Motion (motion.dev) imperative API, re-exported so the whole app shares one
  // engine (used by Stat's entrance / count-up; reach for these for scroll-linked
  // reveals, staggered lists, springs, etc.).
  animate,
  inView,
  scroll,
  stagger,
  spring,
} from './lib/motion'
export { useMediaQuery } from './lib/media'
export { remeasureAfterLayout } from './lib/virtual'
export { createOptimistic } from './lib/createOptimistic'
export { startViewTransition } from './lib/viewTransition'
export { EASE, SPRING, type EaseName, type SpringName } from './lib/easing'
export { createLinkedSelection, type LinkedSelection } from './lib/createLinkedSelection'

// UI components (src/ui) — all 18 extracted. See CLAUDE.md.
export { Accordion, type AccordionItem } from './ui/Accordion'
export { Badge, type BadgeTone } from './ui/Badge'
export { Button, type ButtonVariant } from './ui/Button'
export {
  ButtonGroup,
  ButtonGroupText,
  ButtonGroupSeparator,
  type ButtonGroupProps,
  type ButtonGroupTextProps,
  type ButtonGroupSeparatorProps,
  type ButtonGroupOrientation,
} from './ui/ButtonGroup'
export { AspectRatio, type AspectRatioProps } from './ui/AspectRatio'
export { Label, type LabelProps } from './ui/Label'
export { NativeSelect, type NativeSelectProps, type NativeSelectSize } from './ui/NativeSelect'
export { Prose, type ProseProps, type ProseSize } from './ui/Prose'
export { Card, CardHeader, CardTitle, CardContent } from './ui/Card'
export { Checkbox } from './ui/Checkbox'
export { DateField } from './ui/DateField'
export { type CalendarLabels } from './ui/internal/CalendarCore'
export { TimeField, type TimeFieldProps } from './ui/TimeField'
export { DateTimeField, type DateTimeFieldProps } from './ui/DateTimeField'
export { DateRangePicker, type DateRange, type DateRangePickerProps } from './ui/DateRangePicker'
export { FormField, FormLabel, FormControl, FormDescription, FormError, type FormFieldProps } from './ui/Form'
export {
  Field,
  FieldSet,
  FieldLegend,
  FieldGroup,
  FieldContent,
  FieldLabel,
  FieldTitle,
  FieldDescription,
  FieldSeparator,
  FieldError,
  type FieldProps,
  type FieldSetProps,
  type FieldLegendProps,
  type FieldGroupProps,
  type FieldLabelProps,
  type FieldSeparatorProps,
  type FieldErrorProps,
  type FieldOrientation,
} from './ui/Field'
export {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
  type InputGroupProps,
  type InputGroupAddonProps,
  type InputGroupAddonAlign,
  type InputGroupButtonProps,
  type InputGroupButtonSize,
  type InputGroupInputProps,
  type InputGroupTextareaProps,
} from './ui/InputGroup'
export { FileUpload, type UploadFile, type FileUploadProps } from './ui/FileUpload'
export { MultiSelect, type MultiSelectOption, type MultiSelectProps } from './ui/MultiSelect'
export { Drawer, type DrawerProps, type DrawerSide } from './ui/Drawer'
export { Dropdown, type DropdownItem } from './ui/Dropdown'
export { Dropzone } from './ui/Dropzone'
export { Input } from './ui/Input'
export {
  Questionnaire,
  type QuestionnaireProps,
  type QuestionnaireQuestion,
  type QuestionnaireOption,
  type QuestionnaireAnswers,
  type QuestionnaireLabels,
} from './ui/Questionnaire'
export { Modal } from './ui/Modal'
export { PageHeader } from './ui/PageHeader'
export { Pagination } from './ui/Pagination'
export {
  ShowMore,
  createShowMore,
  markRecent,
  isRecent,
  SHOW_MORE_BATCH,
  SHOW_MORE_SHORT_BATCH,
  type ShowMoreLabels,
  type ShowMoreOptions,
  type ShowMoreProps,
  type ShowMoreVirtualize,
} from './ui/ShowMore'
export { Select } from './ui/Select'
export { Spinner } from './ui/Spinner'
export { Stat, type StatTone } from './ui/Stat'
export { Table, TableHead, TableBody, TableRow, TableHeadCell, TableCell } from './ui/Table'
export { VirtualList } from './ui/VirtualList'
export { Tabs, type TabItem } from './ui/Tabs'
export { toast, Toaster, type ToastTone } from './ui/Toast'
export { Switch } from './ui/Switch'
export { RadioGroup, type RadioOption } from './ui/RadioGroup'
export { Textarea } from './ui/Textarea'
export { Tooltip } from './ui/Tooltip'
export { Popover } from './ui/Popover'
export { HoverCard } from './ui/HoverCard'
export { Alert, type AlertTone } from './ui/Alert'
export { AnnouncementBar, type AnnouncementBarProps, type AnnouncementTone } from './ui/AnnouncementBar'
export { Avatar } from './ui/Avatar'
export { Skeleton } from './ui/Skeleton'
export { Separator } from './ui/Separator'
export { Progress } from './ui/Progress'
export { Meter } from './ui/Meter'
export { Slider } from './ui/Slider'
export { NumberInput } from './ui/NumberInput'
export { Toggle } from './ui/Toggle'
export { ToggleGroup, type ToggleGroupOption } from './ui/ToggleGroup'
export { SegmentedControl, type SegmentedOption } from './ui/SegmentedControl'
export { Breadcrumb, type BreadcrumbItem } from './ui/Breadcrumb'
export {
  Menubar,
  MenubarCheckboxItem,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  type MenubarCheckboxItemProps,
  type MenubarItemProps,
  type MenubarMenuProps,
  type MenubarProps,
  type MenubarRadioGroupProps,
  type MenubarRadioItemProps,
  type MenubarSubProps,
} from './ui/Menubar'
export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuPanelLink,
  NavigationMenuTrigger,
  type NavigationMenuContentProps,
  type NavigationMenuLinkProps,
  type NavigationMenuMobileSection,
  type NavigationMenuPanelLinkProps,
  type NavigationMenuProps,
} from './ui/NavigationMenu'
export { AlertDialog } from './ui/AlertDialog'
export { ContextMenu, type ContextMenuItem } from './ui/ContextMenu'
export { Combobox } from './ui/Combobox'
export { Carousel, type CarouselProps } from './ui/Carousel'
export { Stepper, type StepItem, type StepperProps } from './ui/Stepper'
export { Timeline, type TimelineItem, type TimelineTone, type TimelineProps } from './ui/Timeline'
export { Rating, type RatingProps } from './ui/Rating'
export { PricingTable, type PricingTier, type PricingPeriod } from './ui/PricingTable'
// Page sections — data-driven marketing blocks.
export type { SectionLink } from './ui/internal/sectionKit'
export { SiteNav, type SiteNavProps } from './ui/SiteNav'
export { Hero, type HeroProps, type HeroLayout, type HeroBackground } from './ui/Hero'
export { FeatureGrid, type FeatureGridProps, type FeatureItem } from './ui/FeatureGrid'
export {
  Testimonials,
  type TestimonialsProps,
  type TestimonialItem,
  type TestimonialsLayout,
} from './ui/Testimonials'
export { Faq, type FaqProps, type FaqItem } from './ui/Faq'
export { CtaBanner, type CtaBannerProps } from './ui/CtaBanner'
export {
  ContactSection,
  type ContactSectionProps,
  type ContactField,
  type ContactValues,
} from './ui/ContactSection'
export {
  SiteFooter,
  type SiteFooterProps,
  type FooterColumn,
  type SocialLink,
  type SocialNetwork,
} from './ui/SiteFooter'
export { TeamGrid, type TeamGridProps, type TeamMember } from './ui/TeamGrid'
export { BeforeAfter, type BeforeAfterProps } from './ui/BeforeAfter'
export {
  Configurator,
  type ConfiguratorProps,
  type ConfiguratorGroup,
  type ConfiguratorState,
  type ConfiguratorOption,
  type ConfiguratorItem,
} from './ui/Configurator'
export { Empty, type EmptyProps } from './ui/Empty'
export { Calendar, type CalendarProps } from './ui/Calendar'
export { Tree, type TreeNode, type TreeProps } from './ui/Tree'
export { Kbd } from './ui/Kbd'
export { AvatarGroup, type AvatarGroupProps } from './ui/AvatarGroup'
export { Descriptions, type DescriptionItem, type DescriptionsProps } from './ui/Descriptions'
export { SpecSheet, type SpecSheetProps, type SpecGroup, type SpecRow } from './ui/SpecSheet'
export { RatingsSummary, type RatingsSummaryProps, type RatingSource } from './ui/RatingsSummary'
export { Result, type ResultStatus, type ResultProps } from './ui/Result'
export { Splitter, type SplitterProps } from './ui/Splitter'
export { Command, type CommandItem, type CommandProps } from './ui/Command'
export { TagInput, type TagInputProps } from './ui/TagInput'
export { Collapse } from './ui/Collapse'
export { RingProgress, type RingProgressProps } from './ui/RingProgress'
export { BackToTop, type BackToTopProps } from './ui/BackToTop'
export {
  FloatingActionButton,
  type FloatingActionButtonProps,
  type FloatingActionButtonPosition,
} from './ui/FloatingActionButton'
export { Anchor, type AnchorItem, type AnchorProps } from './ui/Anchor'
export { Highlight, type HighlightProps } from './ui/Highlight'
export { List, type ListItem } from './ui/List'
export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  type ItemMediaVariant,
  type ItemProps,
  type ItemSize,
  type ItemVariant,
} from './ui/Item'
export { ScrollArea, type ScrollAreaOrientation, type ScrollAreaProps } from './ui/ScrollArea'
export { Countdown, type CountdownProps } from './ui/Countdown'
export { Affix } from './ui/Affix'
export { Transfer, type TransferItem, type TransferProps } from './ui/Transfer'
export { Image, type ImageProps } from './ui/Image'
export { SpeedDial, type SpeedDialAction, type SpeedDialProps } from './ui/SpeedDial'
export { BottomNavigation, type BottomNavItem, type BottomNavigationProps } from './ui/BottomNavigation'
export { Marquee } from './ui/Marquee'
export { LogoWall, type LogoWallProps, type LogoItem } from './ui/LogoWall'
export { DataGrid, type DataGridColumn, type DataGridProps } from './ui/DataGrid'
export { TreeSelect, type TreeSelectProps } from './ui/TreeSelect'
export { Cascader, type CascaderOption, type CascaderProps } from './ui/Cascader'
export { Mentions, type MentionOption, type MentionsProps } from './ui/Mentions'
export { Tour, type TourStep, type TourProps } from './ui/Tour'
export {
  NotificationCenter,
  type NotificationItem,
  type NotificationCenterProps,
} from './ui/NotificationCenter'
export { ColorPicker, type ColorPickerProps } from './ui/ColorPicker'
export { Comment, type CommentData, type CommentProps } from './ui/Comment'
export { CalendarHeatmap, type HeatmapValue, type CalendarHeatmapProps } from './ui/CalendarHeatmap'
export { Portal, type PortalProps } from './ui/Portal'
export {
  DirectionProvider,
  useDirection,
  type Direction,
  type DirectionProviderProps,
} from './ui/DirectionProvider'
export { Sortable, type SortableProps } from './ui/Sortable'
export { Clock, type ClockProps } from './ui/Clock'

// Conversation / AI, transitions, and depth surfaces (roadmap phase 1).
export { ChatThread, type ChatThreadProps } from './ui/ChatThread'
export {
  Message,
  MessageGroup,
  type MessageProps,
  type MessageGroupProps,
  type MessageVariant,
  type MessageAlign,
  type ChatRole,
} from './ui/Message'
export { type ChatThreadApi } from './ui/ChatThread'
export { ChatMarker, type ChatMarkerProps, type ChatMarkerVariant } from './ui/ChatMarker'
export {
  Attachment,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
  AttachmentGroup,
  type AttachmentProps,
  type AttachmentActionProps,
  type AttachmentState,
  type AttachmentOrientation,
} from './ui/Attachment'
export { StreamingText, type StreamingTextProps } from './ui/StreamingText'
export { Citation, type CitationProps, SourceList, type SourceListProps } from './ui/Citation'
export { PromptComposer, type PromptComposerProps } from './ui/PromptComposer'
export { ArtifactPanel, type ArtifactPanelProps } from './ui/ArtifactPanel'
export { FloatingToolbar, type FloatingToolbarProps } from './ui/FloatingToolbar'
export { PageTransition, type PageTransitionProps } from './ui/PageTransition'
export { InlineSelect, type InlineSelectProps, type InlineSelectOption } from './ui/InlineSelect'

// Micro-interactions — animated buttons + card/3D transitions (Motion-driven).
export {
  MicroButton,
  type MicroButtonProps,
  type MicroButtonEffect,
  type MicroButtonVariant,
} from './ui/MicroButton'
export { IconMorphButton, type IconMorphButtonProps, type IconMorphButtonVariant } from './ui/IconMorphButton'
export { LikeButton, type LikeButtonProps, type LikeButtonIcon } from './ui/LikeButton'
export {
  SlideArrowButton,
  type SlideArrowButtonProps,
  type SlideArrowButtonVariant,
  type SlideArrowDirection,
} from './ui/SlideArrowButton'
export { FocusBlurGroup, type FocusBlurGroupProps } from './ui/FocusBlurGroup'
export { CardSpread, type CardSpreadProps, type CardSpreadLayout } from './ui/CardSpread'
export { Carousel3D, type Carousel3DProps, type Carousel3DVariant } from './ui/Carousel3D'
export { TimeMachineStack, type TimeMachineStackProps } from './ui/TimeMachineStack'

// Spatial "wow" primitives (bento, dock, beams, meteors).
export { BentoGrid, BentoCard, type BentoGridProps, type BentoCardProps } from './ui/BentoGrid'
export { Dock, type DockItem, type DockProps } from './ui/Dock'
export { AnimatedBeam, type AnimatedBeamProps } from './ui/AnimatedBeam'
export { BorderBeam, type BorderBeamProps } from './ui/BorderBeam'
export { Meteors, type MeteorsProps } from './ui/Meteors'

// AI agent surface + chat affordances.
export { ReasoningTrace, type ReasoningTraceProps } from './ui/ReasoningTrace'
export {
  ToolCallTimeline,
  type ToolCall,
  type ToolCallStatus,
  type ToolCallTimelineProps,
} from './ui/ToolCallTimeline'
export { DiffViewer, type DiffLine, type DiffViewerProps } from './ui/DiffViewer'
export { ModelPicker, type ModelOption, type ModelPickerProps } from './ui/ModelPicker'
export { UsageMeter, type UsageMeterProps } from './ui/UsageMeter'
export { SuggestionChips, type SuggestionChipsProps } from './ui/SuggestionChips'

// Content blocks.
export { Callout, type CalloutTone, type CalloutProps } from './ui/Callout'
export { Snippet, type SnippetProps } from './ui/Snippet'

// Spatial showpieces + motion extras.
export { Globe, type GlobeMarker, type GlobeArc, type GlobeProps } from './ui/Globe'
export { WorldMap, type WorldMapPoint, type WorldMapConnection, type WorldMapProps } from './ui/WorldMap'
export { Confetti, fireConfetti, type ConfettiProps } from './ui/Confetti'
export { CursorTrail, type CursorTrailProps } from './ui/CursorTrail'

// Productivity data views.
export { Kanban, type KanbanCard, type KanbanColumn, type KanbanProps } from './ui/Kanban'
export { GanttChart, type GanttTask, type GanttChartProps } from './ui/GanttChart'
export { TreeTable, type TreeTableColumn, type TreeTableRow, type TreeTableProps } from './ui/TreeTable'
export { PivotTable, type PivotDatum, type PivotTableProps } from './ui/PivotTable'

// Onboarding + commerce.
export {
  OnboardingChecklist,
  type OnboardingStep,
  type OnboardingChecklistProps,
} from './ui/OnboardingChecklist'
export { CouponField, type CouponFieldProps } from './ui/CouponField'

// Media.
export { Lightbox, type LightboxImage, type LightboxProps } from './ui/Lightbox'
export { VideoPlayerShell, type VideoPlayerShellProps } from './ui/VideoPlayerShell'
export { AudioWaveform, type AudioWaveformProps } from './ui/AudioWaveform'

// Spatial + interaction.
export { Lamp, type LampProps } from './ui/Lamp'
export { FollowingPointer, type FollowingPointerProps } from './ui/FollowingPointer'
export { SheetSnap, type SheetSnapProps } from './ui/SheetSnap'

// Advanced form inputs.
export { OtpInput, type OtpInputProps } from './ui/OtpInput'
export { MaskedInput, type MaskedInputProps } from './ui/MaskedInput'
export { CodeEditor, type CodeEditorProps } from './ui/CodeEditor'
export { SignaturePad, type SignaturePadProps } from './ui/SignaturePad'
export { EmojiPicker, type EmojiPickerProps } from './ui/EmojiPicker'

// Scheduling.
export { EventScheduler, type SchedulerEvent, type EventSchedulerProps } from './ui/EventScheduler'
export { AvailabilityPicker, type AvailabilityPickerProps } from './ui/AvailabilityPicker'

// Geo.
export { InteractiveMap, type MapMarker, type InteractiveMapProps } from './ui/InteractiveMap'
export { LocationPicker, type LocationValue, type LocationPickerProps } from './ui/LocationPicker'

// Dev / data tooling.
export {
  QueryBuilder,
  type QueryField,
  type QueryRule,
  type QueryGroup,
  type QueryBuilderProps,
} from './ui/QueryBuilder'
export { JsonViewer, type JsonViewerProps } from './ui/JsonViewer'
export { SpreadsheetGrid, type SpreadsheetGridProps } from './ui/SpreadsheetGrid'

// Collaboration.
export {
  PresenceAvatars,
  type PresenceUser,
  type RemoteCursor,
  type PresenceAvatarsProps,
} from './ui/PresenceAvatars'
export { ActivityFeed, type ActivityItem, type ActivityFeedProps } from './ui/ActivityFeed'
export {
  CopyButton,
  type CopyButtonProps,
  PlayPauseButton,
  type PlayPauseButtonProps,
  MuteButton,
  type MuteButtonProps,
  LockButton,
  type LockButtonProps,
  ThemeMorphButton,
  type ThemeMorphButtonProps,
} from './ui/MorphPresets'

// Phase 2 — code, search, navigation, master-detail.
export { CodeTabs, type CodeTabsProps, type CodeTab } from './ui/CodeTabs'
export { PillSearch, type PillSearchProps, type PillField } from './ui/PillSearch'
export { CategoryStrip, type CategoryStripProps, type CategoryItem } from './ui/CategoryStrip'
export { MasterDetail, type MasterDetailProps, type MasterDetailItem } from './ui/MasterDetail'
export { SlashMenu, type SlashMenuProps, type SlashItem } from './ui/SlashMenu'
export { DataView, type DataViewProps, type DataViewColumn, type DataViewMode } from './ui/DataView'

// Phase 3 — scroll storytelling, finance, spaces/rail.
export { ScrollScene, type ScrollSceneProps } from './ui/ScrollScene'
export { StickyReveal, type StickyRevealProps } from './ui/StickyReveal'
export { BalanceCard, type BalanceCardProps } from './ui/BalanceCard'
export { TransactionFeed, type TransactionFeedProps, type Transaction } from './ui/TransactionFeed'
export { KpiBlock, type KpiBlockProps } from './ui/KpiBlock'
export { MoneyActionButton, type MoneyActionButtonProps, type MoneyActionKind } from './ui/MoneyActionButton'
export { Spaces, type SpacesProps, type Space } from './ui/Spaces'
export { SideRail, type SideRailProps, type SideRailItem } from './ui/SideRail'
export { BlockEditor, type BlockEditorProps, type EditorBlock, type BlockTypeOption } from './ui/BlockEditor'

// Motion components (src/ui) — animation primitives built on the `motion` engine
// (adapted from motion.dev examples). All tree-shakeable and reduced-motion aware;
// `motion` is external, so importing one of these is the only thing that pulls it.
export { ScrambleText, type ScrambleTextProps } from './ui/ScrambleText'
export { TextReveal, type TextRevealProps } from './ui/TextReveal'
export { HoldToConfirm, type HoldToConfirmProps } from './ui/HoldToConfirm'
export { LoadingDots, type LoadingDotsProps } from './ui/LoadingDots'
export { Curtain, type CurtainProps, type CurtainVariant } from './ui/Curtain'
export { Parallax, type ParallaxProps } from './ui/Parallax'
export { FillText, type FillTextProps } from './ui/FillText'
export {
  NotificationStack,
  type NotificationStackProps,
  type StackNotification,
} from './ui/NotificationStack'
export { MultiStateBadge, type MultiStateBadgeProps, type BadgeState } from './ui/MultiStateBadge'
export { NowPlaying, type NowPlayingProps } from './ui/NowPlaying'
export { Expandable, type ExpandableProps } from './ui/Expandable'
export { Typewriter, type TypewriterProps } from './ui/Typewriter'
export { Ripple, spawnRipple, type RippleProps } from './ui/Ripple'
export { Magnetic, type MagneticProps } from './ui/Magnetic'
export { TiltCard, attachTilt, type TiltCardProps } from './ui/TiltCard'
export { Spotlight, attachSpotlight, type SpotlightProps } from './ui/Spotlight'
export { ScrollProgress, type ScrollProgressProps } from './ui/ScrollProgress'
export { GradientText, type GradientTextProps } from './ui/GradientText'
export { flyToCart, type FlyToCartOptions } from './lib/flyToCart'

// Layout (src/layout) — generic shell + backdrop + toggles. App-coupled pieces
// (Sidebar, Topbar, CompanySwitcher, DemoBanner, CommandPalette) stay in the app.
export { AppShell } from './layout/AppShell'
export {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarRail,
  SidebarInset,
  SidebarHeader,
  SidebarFooter,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuSkeleton,
  useSidebar,
  type SidebarProps,
  type SidebarProviderProps,
  type SidebarTriggerProps,
  type SidebarGroupActionProps,
  type SidebarMenuButtonProps,
  type SidebarMenuSubProps,
  type SidebarSide,
  type SidebarVariant,
  type SidebarCollapsible,
} from './ui/Sidebar'
export { SpaceBackground } from './layout/SpaceBackground'
export { Aurora, type AuroraProps } from './layout/Aurora'
export type { ModalProps } from './ui/Modal'
export { ThemedScenery, type ThemedSceneryProps } from './layout/ThemedScenery'
export { SnowScenery } from './layout/SnowScenery'
export { ChristmasBackground } from './layout/ChristmasBackground'
export { ThemeToggle } from './layout/ThemeToggle'
export { EffectsToggle } from './layout/EffectsToggle'
export { NavGroup } from './layout/NavGroup'
export { Section, type SectionWidth, type SectionPad } from './layout/Section'
export { ActionBar, type ActionBarProps, type ActionBarPosition } from './layout/ActionBar'

// Themes (src/themes) — swappable color palettes (Space is the default). Pick one
// with `selectTheme('dino')`, restore the saved one with `initTheme()`, or build
// your own from a ThemeDefinition. Distinct from the light/dark `setTheme` above.
export {
  themes,
  space,
  dino,
  doctor,
  scientist,
  soccer,
  snow,
  christmas,
  activeTheme,
  selectTheme,
  applyThemeDefinition,
  initTheme,
  themeToCss,
  themeToJson,
  TOKEN_ORDER,
  type ThemeDefinition,
  type Palette,
} from './themes'
