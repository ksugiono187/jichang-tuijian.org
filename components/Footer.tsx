import Link from "next/link";
import { Mail, Send, Link2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/80 backdrop-blur-md mt-24 py-12">
      <div className="container mx-auto px-6 max-w-7xl text-center text-slate-500 text-sm space-y-6">
        <p className="max-w-2xl mx-auto">本站致力于提供最新、最客观的机场推荐、机场对比与价格流分析，帮助您解决“机场推荐哪个比较好”的疑问。</p>
        <p>所列机场及优惠券信息仅供参考，购买前请以官网最新信息为准。</p>
        
        <div className="flex justify-center space-x-6">
          <Link href="/about" className="hover:text-white transition-colors">关于我们</Link>
          <Link href="/privacy" className="hover:text-white transition-colors">隐私政策</Link>
          <Link href="/disclaimer" className="hover:text-white transition-colors">免责声明</Link>
        </div>

        <div className="flex justify-center items-center space-x-8 pt-4">
          <a href="mailto:ksugiono187@gmail.com" className="flex items-center space-x-2 hover:text-brand-400 transition-colors">
            <Mail className="w-4 h-4" />
            <span>ksugiono187@gmail.com</span>
          </a>
          <a href="https://t.me/Hy_0027" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-[#0088cc] transition-colors">
            <Send className="w-4 h-4" />
            <span>@Hy_0027</span>
          </a>
        </div>

        {/* 友情链接 */}
        <div className="pt-6 border-t border-white/5 max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <span className="text-slate-500 font-semibold flex items-center gap-1">
              <Link2 className="w-3.5 h-3.5 text-slate-500" />
              友情链接：
            </span>
            <a 
              href="https://jiediango.pro/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-brand-400 transition-colors hover:underline"
            >
              节点GO
            </a>
            <span className="text-slate-700">•</span>
            <a 
              href="https://jcvpn.blog/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-brand-400 transition-colors hover:underline"
            >
              叮当观察
            </a>
            <span className="text-slate-700">•</span>
            <a 
              href="https://tutunetwork.blog/airports/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-brand-400 transition-colors hover:underline"
            >
              菟菟博客
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 w-1/2 mx-auto">
          <p>&copy; {new Date().getFullYear()} 机场推荐指南. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
