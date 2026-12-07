import { WebsiteHeader } from "@/modules/shared/presentation/components/website-header";
import { WebsiteFooter } from "@/modules/shared/presentation/components/website-footer";

type WebsiteLayoutProps = {
  children: React.ReactNode;
};

export default function WebsiteLayout({ children }: WebsiteLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <WebsiteHeader />

      <div className="flex-1">
        {children}
      </div>

      <WebsiteFooter />
    </div>
  );
}