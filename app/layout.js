import "./globals.css";
import { AppProviders } from "@/components/layout/AppProviders";
import { AuthSessionProvider } from "@/components/layout/AuthSessionProvider";

export const metadata = {
  title: "المدينة ستيج — جمعية أطفال طيبة × جمعية البر بالمدينة المنورة",
  description:
    "منصة وطنية لتنمية مهارات الإلقاء والخطابة والارتجال لدى الأطفال من 7 إلى 15 عاماً.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AuthSessionProvider>
          <AppProviders>{children}</AppProviders>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
