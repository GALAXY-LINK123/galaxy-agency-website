"use client";

import Link from "next/link";
import {
  ChevronLeft,
  Phone,
  MessageSquare,
  ExternalLink,
  User,
  FileText,
  LogIn,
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
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 flex-shrink-0">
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

export default function UserPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <div className="sticky top-0 z-10 bg-green-600 text-white shadow-md">
        <div className="mx-auto max-w-md px-4 py-3 flex items-center">
          <Link href="/" className="mr-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 active:bg-white/30">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Link>
          <div>
            <h1 className="text-lg font-bold">ユーザー向け</h1>
            <p className="text-xs text-green-200">User Support</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-md px-4 py-6 space-y-6">
        {/* dmobileユーザー窓口 */}
        <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
          <div className="flex items-center mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
              <Phone className="h-5 w-5 text-green-600" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <p className="text-xs text-gray-500">dmobile ユーザー窓口</p>
              <p className="text-2xl font-bold text-green-700 tracking-wide">050-3310-6875</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            <span className="inline-flex items-center gap-1">
              📅 平日 10:00〜17:00
            </span>
          </p>
          <div className="flex gap-3">
            <a
              href="tel:050-3310-6875"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3 text-white font-semibold text-sm active:bg-green-700 transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              電話する
            </a>
            <a
              href="https://help.dmobile.jp/hc/ja/requests/new"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-green-600 py-3 text-green-600 font-semibold text-sm active:bg-green-50 transition-colors"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              問い合わせ
            </a>
          </div>
        </div>

        {/* ユーザー向けリンク */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <User className="h-5 w-5 text-green-600" aria-hidden="true" />
            <h2 className="text-base font-bold text-gray-700">dmobile サービス</h2>
          </div>
          <div className="space-y-2">
            <LinkCard
              title="ユーザーマイページ"
              description="ログイン・各種手続き"
              url="https://mypage.dmobile.jp/?act=login"
              icon={<LogIn className="h-5 w-5 text-green-600" />}
            />
            <LinkCard
              title="ユーザー用サポートデスク"
              description="よくある質問・サポート情報"
              url="https://help.dmobile.jp/hc/ja"
              icon={<FileText className="h-5 w-5 text-green-600" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
