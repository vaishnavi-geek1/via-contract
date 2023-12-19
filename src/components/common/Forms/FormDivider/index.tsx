import { nunito } from "@/app/fonts";
import styles from "./styles.module.css";

type PropType = {
  label: string;
};

const FormDivider = (props: PropType) => {
  return (
    <div className={`${styles.divider__container} mb-3`}>
      <hr className={styles.divider} />
      <h2 className={`${nunito.className} ${styles.divider__label} mx-3`}>
        {props.label}
      </h2>
      <hr className={styles.divider} />
    </div>
  );
};

export default FormDivider;
