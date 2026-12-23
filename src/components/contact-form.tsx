"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const types = ["Nhà ở", "Nội thất", "Cải tạo", "Thương mại"];

const CONTACT_ENDPOINT = "/contact.php";

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error" | "server_error"
  >("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const projectType = String(data.get("type") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !phone || !projectType || !message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        credentials: "same-origin",
      });

      let payload: { ok?: boolean } = {};
      try {
        payload = (await response.json()) as { ok?: boolean };
      } catch {
        payload = {};
      }

      if (response.ok && payload.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      setStatus("server_error");
    } catch {
      setStatus("server_error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="company">Công ty</Label>
        <Input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Họ và tên *</Label>
          <Input id="name" name="name" required placeholder="Nguyễn Văn A" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Số điện thoại *</Label>
          <Input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            placeholder="0901 956 222"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="ban@email.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">Loại công trình *</Label>
          <select
            id="type"
            name="type"
            required
            defaultValue=""
            className="flex h-11 w-full rounded-md border border-ink/15 bg-foam px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          >
            <option value="" disabled>
              Chọn loại công trình
            </option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Chia sẻ thêm về dự án *</Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Mô tả ngắn về mảnh đất, quy mô hoặc mong muốn của bạn…"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Đang gửi…" : "Gửi yêu cầu tư vấn ↗"}
      </Button>

      {status === "success" && (
        <p
          className="rounded-[1rem] bg-mist px-4 py-3 text-sm text-jade-deep"
          role="status"
        >
          Cảm ơn bạn. Yêu cầu đã được gửi tới email Đảo Ngọc Plus — đội ngũ
          sẽ liên hệ lại sớm.
        </p>
      )}
      {status === "error" && (
        <p
          className="rounded-[1rem] bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          Vui lòng điền đầy đủ các trường bắt buộc.
        </p>
      )}
      {status === "server_error" && (
        <p
          className="rounded-[1rem] bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          Chưa gửi được yêu cầu. Vui lòng gọi{" "}
          <a href="tel:0901956222" className="font-medium underline">
            0901 956 222
          </a>{" "}
          hoặc email{" "}
          <a href="mailto:daongocplus@gmail.com" className="font-medium underline">
            daongocplus@gmail.com
          </a>
          .
        </p>
      )}

      <p className="text-xs text-ink/45">
        Thông tin được gửi tới email daongocplus@gmail.com để phản hồi yêu cầu
        tư vấn.
      </p>
    </form>
  );
}