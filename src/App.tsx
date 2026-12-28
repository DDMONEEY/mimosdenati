import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { StructuredData } from "@/components/seo/StructuredData";
import { HomePage } from "@/pages/HomePage";

export default function App() {
  return (
    // LazyMotion carrega apenas os recursos de animação usados no site;
    // MotionConfig respeita a preferência do sistema por menos movimento.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <StructuredData />
        <SiteLayout>
          <HomePage />
        </SiteLayout>
      </MotionConfig>
    </LazyMotion>
  );
}
