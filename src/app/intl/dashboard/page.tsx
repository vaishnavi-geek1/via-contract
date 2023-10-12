"use client"
import { Card, Container, Row, Col } from "react-bootstrap"
import styles from './page.module.css';

export default function Students() {
    return (

        <>
            <Container fluid >
                <Row className="px-3">
                    <Col xl={6}>
                        <Card className={`${styles.card1}`}>
                            <div className="p-4">
                                <div className={styles.innerTitle}>Card Title</div>
                                <div className={styles.innerSubtitle}>Sub Text</div>
                            </div>
                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card className={`${styles.card1}`}>
                            <div className="p-4">
                                <div className={styles.innerTitle}>Card Title</div>
                                <div className={styles.innerSubtitle}>Sub Text</div>
                            </div>
                        </Card>
                    </Col>
                </Row>
                <Row className="px-3">
                    <Col xl={6}>
                        <Card className={`${styles.card1}`}>
                            <div className="p-4">
                                <div className={styles.innerTitle}>Card Title</div>
                                <div className={styles.innerSubtitle}>Sub Text</div>
                            </div>

                        </Card>
                    </Col>
                    <Col xl={6}>
                        <Card className={`${styles.card1}`}>
                            <div className="p-4">
                                <div className={styles.innerTitle}>Card Title</div>
                                <div className={styles.innerSubtitle}>Sub Text</div>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>

    )
}