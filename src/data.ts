import { FileCheck, BarChart, Network, FileText, BookOpen, LineChart, PieChart } from 'lucide-react';

export const projects = [
  {
    id: 'my-bao',
    title: 'Báo Cáo Nghiệm Thu Mỹ Bảo',
    description: 'Trang báo cáo nghiệm thu dự án Mỹ Bảo.',
    url: 'https://bao-cao-nghiem-thu-my-bao.vercel.app/',
    icon: FileCheck,
    color: 'bg-blue-500',
    category: 'Nghiệm Thu'
  },
  {
    id: 'cll',
    title: 'Phân Tích CLL',
    description: 'Hệ thống phân tích dữ liệu chuyên sâu.',
    url: 'https://ph-n-t-ch-cll.vercel.app/',
    icon: BarChart,
    color: 'bg-indigo-500',
    category: 'Phân Tích Dữ Liệu'
  },
  {
    id: 'topo',
    title: 'Giả Lập Topo Mạng FPT',
    description: 'Mô phỏng và giả lập cấu trúc topo mạng truyền dẫn.',
    url: 'https://mo-phong-topo-mang.vercel.app/',
    icon: Network,
    color: 'bg-emerald-500',
    category: 'Mạng & Viễn Thông'
  },
  {
    id: 'nghiem-thu',
    title: 'Báo Cáo Check List Hàng Ngày',
    description: 'Hệ thống báo cáo check list và kiểm tra công việc.',
    url: 'https://bao-cao-nghi-m-thu.vercel.app/',
    icon: FileText,
    color: 'bg-amber-500',
    category: 'Nghiệm Thu'
  },
  {
    id: 'tai-lieu',
    title: 'Tài Liệu Kỹ Thuật Công Nghệ',
    description: 'Trang tổng hợp tài liệu, quy trình và hướng dẫn.',
    url: 'https://sites.google.com/view/kythuatcongnghetailieu?usp=sharing',
    icon: BookOpen,
    color: 'bg-rose-500',
    category: 'Tài Liệu'
  },
  {
    id: 'cl-phat-sinh',
    title: 'Phân Tích CL Phát Sinh',
    description: 'Hệ thống theo dõi và phân tích chất lượng phát sinh.',
    url: 'https://theo-d-i-cl.vercel.app/',
    icon: LineChart,
    color: 'bg-purple-500',
    category: 'Phân Tích Dữ Liệu'
  },
  {
    id: 'tong-hop-clps-cll',
    title: 'Tổng Hợp Báo Cáo CLPS Tháng & CLL KTV',
    description: 'Hệ thống tổng hợp báo cáo CLPS của tháng và CLL của KTV.',
    url: 'https://nh-gi-ktv-test-295965621946.asia-southeast1.run.app',
    icon: PieChart,
    color: 'bg-cyan-500',
    category: 'Phân Tích Dữ Liệu'
  }
];
