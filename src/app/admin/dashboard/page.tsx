import { nunito } from '@/app/fonts';
import styles from './styles.module.css'
import BreadcrumbNav from '@/components/BreadcrumbNav';

const Page = () => {
  return (
    <div className="container-fluid px-4">
      <BreadcrumbNav />
      <div>
        <h1 className={`${nunito.className} ${styles.page__title}`}>Dashboard</h1>
        <p>subtext</p>
      </div>
      <div className="py-5 bg-body rounded shadow-sm"></div>
      <div className={`${styles.content__wrapper} py-5 my-3 bg-body rounded shadow-sm`}>
      </div>
    </div>
  );
};

export default Page;
