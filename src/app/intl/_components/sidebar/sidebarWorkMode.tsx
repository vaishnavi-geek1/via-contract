"use client"
import { nunito } from '@/app/fonts';
import styles from './sidebar.module.css';
import { ArrowLeft } from 'react-bootstrap-icons';
import { sideWorkModeData } from './sideWorkModeData';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Stack } from 'react-bootstrap';
const StudentsWorkMode = () => {
  const currentPath = usePathname();
  const router = useRouter();
  const backButton = () => {
    router.back();
  }
  return (
    <div className={`mb-4 ms-4 ${styles.sidebar} d-none d-md-block`}>
      <button type='button' className={styles.back_dashboard} onClick={backButton}>
        <ArrowLeft size={16} />
        <span className={styles.back_font}>Back To Page Title</span>
      </button><hr />
      <div className="py-3">
        <span className={styles.font_title}>New Student Check-in</span>
      </div>

      <div>
        <ul className="flex-grow-auto px-0">
          <Stack gap={3}>
            {sideWorkModeData.map((item) => {
              return (
                <li
                  key={item.id}
                  className={`${currentPath === item.route ? `${styles.active__link}` : ""
                    } d-flex align-items-center py-2 mb-2 border border-solid 1px`}
                >
                  <Link
                    className={`${currentPath === item.route ? "text-light" : "text-dark"
                      } text-decoration-none ps-2 ${nunito.className} ${styles.link}`}
                    href={item.route}
                  >
                    <item.icon color={currentPath === item.route ? "white" : '#446372'}
                      size={24} />
                    <span className={`ps-2 d-inline ${nunito.className}`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </Stack>
        </ul>
      </div>
    </div>
  )
}
export default StudentsWorkMode;