import Link from "next/link";
import { usePathname } from "next/navigation";

const LanguageSwitcher = () => {
    const pathname = usePathname();
    
    // Extraire la locale actuelle et le chemin sans locale
    const locale = pathname.split('/')[1];
    const isValidLocale = ['fr', 'en'].includes(locale);
    const currentLocale = isValidLocale ? locale : 'fr';
    const pathWithoutLocale = isValidLocale ? pathname.replace(`/${locale}`, '') || '/' : pathname;
    
    return (
      <div className="language-switcher d-flex align-items-center me-4">
        <Link 
          href={`/fr${pathWithoutLocale}`}
          className={`btn btn-sm ${currentLocale === 'fr' ? 'btn-thm' : 'btn-outline-light'} me-2`}
        >
          <span className="flag-icon">🇫🇷</span>
        </Link>
        <Link 
          href={`/en${pathWithoutLocale}`}
          className={`btn btn-sm ${currentLocale === 'en' ? 'btn-thm' : 'btn-outline-light'}`}
        >
          <span className="flag-icon">🇬🇧</span>
        </Link>
      </div>
    );
  };

export default LanguageSwitcher;