"use client";

import Link from "next/link";
import {
  ChevronLeft,
  Phone,
  MessageSquare,
  ExternalLink,
  Briefcase,
  FileText,
  Shield,
  GraduationCap,
  Building2,
  LogIn,
  Wallet,
  ClipboardList,
} from "lucide-react";

interface LinkItem {
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
}

function LinkCard({ title, description, url, icon }: LinkItem) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center rounded-xl bg-white p-4 shadow-sm border border-gray-100 active:bg-gray-50 transition-colors"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 flex-shrink-0">
        {icon}
      </div>
      <div className="ml-3 flex-1 min-w-0">
        <p className="text-base font-semibold text-gray-900 leading-tight">{title}</p>
        <p className="mt-0.5 text-xs text-gray-500 truncate">{description}</p>
      </div>
      <ExternalLink className="h-4 w-4 text-gray-400 flex-shrink-0 ml-2" aria-hidden="true" />
    </a>
  );
}

export default function AgencyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <div className="sticky top-0 z-10 bg-blue-600 text-white shadow-md">
        <div className="mx-auto max-w-md px-4 py-3 flex items-center">
          <Link href="/" className="mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 active:bg-white/30">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div>
            <h1 className="text-lg font-bold">代理店向け</h1>
            <p className="text-xs text-blue-200">Agency Portal</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        {/* JTBC代理店相談窓口 */}
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex items-center mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
              <Phone className="h-5 w-5 text-blue-600" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <p className="text-xs text-gray-500">JTBC 代理店相談窓口</p>
              <p className="text-2xl font-bold text-blue-700 tracking-wide">050-3668-2400</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            <span className="inline-flex items-center gap-1">
              📅 平日 10:00〜17:00
            </span>
          </p>
          <div className="flex gap-3">
            <a
              href="tel:050-3668-2400"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-white font-semibold text-sm active:bg-blue-700 transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              電話する
            </a>
            <a
              href="https://biz.help.jtbc.info/hc/ja/requests/new"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-blue-600 py-3 text-blue-600 font-semibold text-sm active:bg-blue-50 transition-colors"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              問い合わせ
            </a>
          </div>
        </div>

        {/* JTBCセクション */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Briefcase className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-700">JTBC</h2>
          </div>
          <div className="space-y-2">
            <LinkCard
              title="代理店マイページ"
              description="ログイン・各種手続き"
              url="https://mypage.dmobile.jp/?act=login"
              icon={<LogIn className="h-5 w-5 text-blue-600" />}
            />
            <LinkCard
              title="代理店用サポートデスク"
              description="よくある質問・サポート情報"
              url="https://biz.help.jtbc.info/hc/ja"
              icon={<FileText className="h-5 w-5 text-blue-600" />}
            />
            <LinkCard
              title="JTBC安心パック申込"
              description="代理店様向け安心パック"
              url="https://biz.help.jtbc.info/hc/ja/articles/44148039611545--%E4%BB%A3%E7%90%86%E5%BA%97%E6%A7%98%E5%90%91%E3%81%91-JTBC%E5%AE%89%E5%BF%83%E3%83%91%E3%83%83%E3%82%AF"
              icon={<Shield className="h-5 w-5 text-blue-600" />}
            />
            <LinkCard
              title="安心パック付帯 保険金請求フォーム"
              description="通信端末修理費用保険の請求"
              url="https://biz.help.jtbc.info/hc/ja/articles/52995257771673--%E4%BB%A3%E7%90%86%E5%BA%97%E6%A7%98%E5%90%91%E3%81%91-JTBC%E5%AE%89%E5%BF%83%E3%83%91%E3%83%83%E3%82%AF%E4%BB%98%E5%B8%AF%E7%89%B9%E5%85%B8-%E9%80%9A%E4%BF%A1%E7%AB%AF%E6%9C%AB%E4%BF%AE%E7%90%86%E8%B2%BB%E7%94%A8%E4%BF%9D%E9%99%BA"
              icon={<ClipboardList className="h-5 w-5 text-blue-600" />}
            />
            <LinkCard
              title="総務省届出"
              description="電気通信媒介業届出の申請方法"
              url="https://biz.help.jtbc.info/hc/ja/articles/33272869795993-%E9%9B%BB%E6%B0%97%E9%80%9A%E4%BF%A1%E5%AA%92%E4%BB%8B%E6%A5%AD%E5%B1%8A%E5%87%BA%E3%81%AE-%E6%96%B0%E8%A6%8F%E5%B1%8A%E5%87%BA-%E7%94%B3%E8%AB%8B%E6%96%B9%E6%B3%95"
              icon={<Building2 className="h-5 w-5 text-blue-600" />}
            />
            <LinkCard
              title="EWAウォレットアプリ登録"
              description="ウォレットアプリ登録の流れ"
              url="https://biz.help.jtbc.info/hc/ja/articles/53395086486681-EWA%E3%82%A6%E3%82%A9%E3%83%AC%E3%83%83%E3%83%88%E3%82%A2%E3%83%97%E3%83%AA%E7%99%BB%E9%8C%B2%E3%81%AE%E6%B5%81%E3%82%8C"
              icon={<Wallet className="h-5 w-5 text-blue-600" />}
            />
          </div>
        </div>

        {/* STSセクション */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <GraduationCap className="h-5 w-5 text-purple-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-700">STS</h2>
          </div>
          <div className="space-y-2">
            <LinkCard
              title="全国スマホ応援団140校"
              description="スマホ教室・サポート情報"
              url="https://ouensumaho.club/"
              icon={<GraduationCap className="h-5 w-5 text-purple-600" />}
            />
          </div>
        </div>

        {/* MPCAセクション */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Building2 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-700">MPCA（移動通信端末診断士協会）</h2>
          </div>
          <div className="space-y-2">
            <LinkCard
              title="移動通信端末診断士 協会サイト"
              description="協会の公式サイト・情報"
              url="https://help.mpca.or.jp/hc/ja"
              icon={<Building2 className="h-5 w-5 text-indigo-600" />}
            />
            <LinkCard
              title="協会員システムログイン"
              description="会員専用システムへのログイン"
              url="https://id.mpca.or.jp/login"
              icon={<LogIn className="h-5 w-5 text-indigo-600" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
