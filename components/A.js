import Link from "next/link";
import styles from '../styles/A.module.css'
import React from "react";
export default function A({href, text}) {
return (
    <Link href={href}>
        <span className={styles.link}>{text}</span>
    </Link>
)
}
