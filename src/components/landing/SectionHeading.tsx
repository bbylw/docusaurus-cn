import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className={styles.heading}>
      <span className={styles.kicker}>{kicker}</span>
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </div>
  );
}
