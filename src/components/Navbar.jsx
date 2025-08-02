import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function Navbar() {
  const {
    i18n: { t, changeLanguage, language },
  } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(language);

  const handleChangeLanguage = (lng) => {
    setCurrentLanguage(lng);
    changeLanguage(lng);
  };

  return (
    <div className='flex items-center justify-between px-24 py-8 bg-cyan-600'>
      <div>
        <span className='text-2xl font-bold text-blue-900'>Logo</span>
      </div>

      <ul className='flex gap-12 '>
        <li>{t('home')}</li>
        <li>{t('about')}</li>
        <li>{t('blog')}</li>
        <li>{t('services')}</li>
        <li>{t('contact')}</li>
      </ul>

      <div className='flex gap-4'>
        <button onClick={() => handleChangeLanguage('uz')}>uz</button>
        <button onClick={() => handleChangeLanguage('ru')}>ru</button>
        <button onClick={() => handleChangeLanguage('en')}>en</button>
      </div>
    </div>
  );
}

export default Navbar;
