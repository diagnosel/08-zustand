import css from './Footer.module.css';
import responsive from '@/app/Responsive.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={responsive.footerContent}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={`${css.wrap} ${responsive.footerLinks}`}>
          <p>Developer: Aurika Sarieva</p>
          <p>
            Contact us: <a href="https://github.com/diagnosel">GitHub</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
