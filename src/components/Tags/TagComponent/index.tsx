import styles from "./styles.module.css";

type PropType = {
  name: string;
  emoji: string;
  bgHexCode: string;
  fontHexCode: string;
};

const TagComponent = ({ name, emoji, bgHexCode, fontHexCode }: PropType) => {
  return (
    <div
      className={`${styles.tag__wrapper} d-flex align-items-center`}
      style={{ backgroundColor: bgHexCode }}
    >
      <div>{emoji}</div>
      <div>
        <div className={styles.tag__name} style={{ color: fontHexCode }}>
          {name}
        </div>
      </div>
    </div>
  );
};

export default TagComponent;
