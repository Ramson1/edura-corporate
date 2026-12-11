import {
  RiBankCardLine,
  RiBarChartBoxLine,
  RiBookOpenLine,
  RiCalendarCheckLine,
  RiComputerLine,
  RiDatabase2Line,
  RiFileTextLine,
  RiGlobalLine,
  RiGraduationCapLine,
  RiGroupLine,
  RiLineChartLine,
  RiLock2Line,
  RiParentLine,
  RiShieldCheckLine,
  RiShoppingBag3Line,
  RiSparklingLine,
  RiStore3Line,
  RiTeamLine,
  RiTimeLine,
  RiUserStarLine,
} from "react-icons/ri";

const ICONS = {
  dashboard: RiBarChartBoxLine,
  student: RiGraduationCapLine,
  staff: RiTeamLine,
  attendance: RiCalendarCheckLine,
  cbt: RiComputerLine,
  inventory: RiStore3Line,
  owner: RiUserStarLine,
  teacher: RiBookOpenLine,
  parent: RiParentLine,
  finance: RiBankCardLine,
  resources: RiShoppingBag3Line,
  trust: RiShieldCheckLine,
  data: RiDatabase2Line,
  group: RiGroupLine,
  website: RiGlobalLine,
  growth: RiLineChartLine,
  files: RiFileTextLine,
  time: RiTimeLine,
  lock: RiLock2Line,
  sparkle: RiSparklingLine,
};

export default function SiteIcon({ name, ...props }) {
  const Icon = ICONS[name] || RiShieldCheckLine;
  return <Icon {...props} />;
}
