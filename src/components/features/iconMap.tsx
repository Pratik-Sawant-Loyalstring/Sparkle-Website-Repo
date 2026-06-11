import {
  ScanLine, Activity, CreditCard, Barcode, Store,
  LayoutDashboard, LineChart, Users, FileText,
  Tag, Radio, ClipboardCheck,
} from "lucide-react";
import type { ReactNode } from "react";

export const iconMap: Record<string, ReactNode> = {
  ScanLine: <ScanLine />,
  Activity: <Activity />,
  CreditCard: <CreditCard />,
  Barcode: <Barcode />,
  Store: <Store />,
  LayoutDashboard: <LayoutDashboard />,
  LineChart: <LineChart />,
  Users: <Users />,
  FileText: <FileText />,
  Tag: <Tag />,
  Radio: <Radio />,
  ClipboardCheck: <ClipboardCheck />,
};
