"use client"
import React from 'react';

import styles from './sidebar.module.css';
import { Stack } from 'react-bootstrap';
import { Texas} from '@/components/svgs';
import { nunito } from '@/app/fonts';
import { SideNavDataStudent } from './sideNavData';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
const StudentsSidebar = () => {
  const currentPath = usePathname();
  return (
    <div className={`mb-4 ms-4 ${styles.sidebar} d-none d-md-block`}>
      <Stack gap={5}>
        <Stack gap={4}>
          <Texas />
          <div className={` ${styles.para}  `}>
            Via University

          </div>
          <div className={`${styles.shortPara}`}>
            Office for International Students & Scholars
          </div>

        </Stack>
        <Stack gap={4}>
         

            <ul className="flex-grow-auto px-0">
              {SideNavDataStudent.map((item) => {
                return (
                 <div key={item.id}>
                  <li
                    
                    className={`${currentPath === item.route ? `${styles.active__link}` : ""
                      } d-flex align-items-center p-2 mb-2`}
                  >
                    <Link
                      className={`${currentPath === item.route ? "text-light" : "text-dark"
                        } text-decoration-none ${nunito.className} ${styles.link}`}
                      href={item.route}
                    >
                      <item.icon  color={currentPath === item.route ? "white" :'#446372'} size={24}/>
                      <span className={`ps-2 d-inline`}>
                        {item.label}
                      </span>
                    </Link>
                  </li>
                 {item.id === 2 && <hr />}</div>
                ); 
              })}
            </ul>
        
        </Stack>
      </Stack>
    </div>
  );
};

export default StudentsSidebar;
