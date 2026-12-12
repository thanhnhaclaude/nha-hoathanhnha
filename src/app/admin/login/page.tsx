import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createSession, getSession, verifyCredentials } from "@/lib/auth";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";

export const metadata: Metadata = { title: "Đăng nhập quản trị", robots: { index: false } };
export const dynamic = "force-dynamic";

async function login(formData: FormData) {
  "use server";
  // Giới hạn tối đa 5 lần thử sai / 15 phút theo IP hash (chống dò mật khẩu)
  const rl = await checkRateLimit("admin-login", 5, 15 * 60 * 1000);
  if (!rl.allowed) redirect("/admin/login/?err=limit");

  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  // Chậm lại một chút để hạn chế dò mật khẩu
  await new Promise((r) => setTimeout(r, 400));
  if (!(await verifyCredentials(username, password))) redirect("/admin/login/?err=1");
  resetRateLimit(rl.key);
  await createSession(username);
  redirect("/admin/");
}

export default async function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  if (await getSession()) redirect("/admin/");
  const { err } = await searchParams;
  return (
    <main className="grid min-h-screen place-items-center bg-surface-muted px-4">
      <form action={login} className="w-full max-w-sm space-y-5 rounded-3xl bg-surface p-8 shadow-xl">
        <Image src="/brand/logo-thanh-nha.webp" alt="Hoa Thanh Nhã" width={957} height={213} className="mx-auto h-14 w-auto" priority />
        <h1 className="text-center font-display text-3xl font-bold">Quản trị cửa hàng</h1>
        <div>
          <label htmlFor="username" className="label">
            Tên đăng nhập
          </label>
          <input id="username" name="username" required autoComplete="username" className="field" />
        </div>
        <div>
          <label htmlFor="password" className="label">
            Mật khẩu
          </label>
          <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
        </div>
        {err && (
          <p role="alert" className="text-sm text-danger">
            {err === "limit" ? "Bạn thử đăng nhập quá nhiều lần. Vui lòng đợi 15 phút rồi thử lại." : "Sai tên đăng nhập hoặc mật khẩu."}
          </p>
        )}
        <button className="btn-primary h-12 w-full">Đăng nhập</button>
      </form>
    </main>
  );
}
