import Link from "next/link";
import { Briefcase, User, Heart, ChevronRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800">
      {/* ヘッダー */}
      <div className="px-4 pt-12 pb-8 text-center text-white">
        <div className="mb-3 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
            <span className="text-3xl">🔗</span>
          </div>
        </div>
        <h1 className="text-2xl font-bold leading-tight">GALAXY通信代理店</h1>
        <p className="mt-1 text-lg font-medium text-blue-100">総合リンク集</p>
        <p className="mt-2 text-sm text-blue-200">各種サービスへのアクセスはこちら</p>
      </div>

      {/* カテゴリカード */}
      <div className="mx-auto max-w-md px-4 pb-8">
        <div className="space-y-4">
          <Link href="/agency">
            <div className="flex items-center rounded-2xl bg-white p-5 shadow-lg active:scale-95 transition-transform">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                <Briefcase className="h-7 w-7 text-blue-600" aria-hidden="true" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-blue-500 uppercase tracking-wide">AGENCY</p>
                <h2 className="text-xl font-bold text-gray-900">代理店向け</h2>
                <p className="mt-0.5 text-sm text-gray-500">マイページ・申込・各種手続き</p>
              </div>
              <ChevronRight className="h-6 w-6 text-gray-400" aria-hidden="true" />
            </div>
          </Link>

          <Link href="/user">
            <div className="flex items-center rounded-2xl bg-white p-5 shadow-lg active:scale-95 transition-transform">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100">
                <User className="h-7 w-7 text-green-600" aria-hidden="true" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-green-500 uppercase tracking-wide">USER</p>
                <h2 className="text-xl font-bold text-gray-900">ユーザー向け</h2>
                <p className="mt-0.5 text-sm text-gray-500">マイページ・サポート・問い合わせ</p>
              </div>
              <ChevronRight className="h-6 w-6 text-gray-400" aria-hidden="true" />
            </div>
          </Link>

          <Link href="/elderly">
            <div className="flex items-center rounded-2xl bg-white p-5 shadow-lg active:scale-95 transition-transform">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-rose-100">
                <Heart className="h-7 w-7 text-rose-500" aria-hidden="true" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-xs font-medium text-rose-500 uppercase tracking-wide">SUPPORT</p>
                <h2 className="text-xl font-bold text-gray-900">高齢者サポート</h2>
                <p className="mt-0.5 text-sm text-gray-500">80歳以上のご契約時の注意点</p>
              </div>
              <ChevronRight className="h-6 w-6 text-gray-400" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </div>

      {/* フッター */}
      <div className="pb-8 text-center">
        <p className="text-sm text-blue-200">GALAXY通信代理店 業務支援ツール</p>
        <p className="mt-1 text-xs text-blue-300">ご不明な点はお気軽にお問い合わせください</p>
      </div>
    </div>
  );
}
