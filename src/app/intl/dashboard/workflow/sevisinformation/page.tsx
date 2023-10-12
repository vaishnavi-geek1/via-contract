"use client"
import { Card, Form, Button, Container, Row, Col } from "react-bootstrap"
import styles from "../page.module.css"
import BreadcrumbNav from "@/components/BreadcrumbNav";
import { ProgressBar } from "react-bootstrap";
import { nunito } from "@/app/fonts";
import Progressbar from "@/app/intl/_components/progressbar/progressbar";
import { useRouter } from "next/navigation";

export default function WorkMode() {
    const router = useRouter();
    var progressValue = Progressbar(2);
    const backButton = () => {
        router.back();
    }
    return (

        <Card className={`${styles.card1} mx-4 mb-4 h-100`}>
            <BreadcrumbNav />
            <div className="w-100 ">
                <div className={`${styles.innerTitle} pb-2`}>Workflow Title</div>
                <div className={`${styles.innerSubtitle} mb-2 pb-2`}>Subtext</div>
                <ProgressBar now={progressValue} className={styles.progress_bar} />
            </div>
            <Card className="p-4 my-4 w-100 h-100 ">
                <div className="mb-5">
                    <div className={`${nunito.className} ${styles.innerTitle} pb-2`}>Section Title</div>
                    <div className={`${styles.innerSubtitle} pb-2`}>Subtext</div>
                </div>
                <Form >
                    <Row className="mb-5">

                        <Col md={6} className="mb-5">
                            <div className="pe-3">
                                <Form.Group controlId="Placeholder">
                                    <Form.Label className={`${nunito.className} ${styles.font_form}`}>Placeholder</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Placeholder"
                                        name="Placeholder"

                                        required
                                    />
                                </Form.Group>
                            </div>
                        </Col>
                        <Col md={6} className="mb-5">
                            <div className="pe-3">
                                <Form.Group controlId="Placeholder">
                                    <Form.Label className={`${nunito.className} ${styles.font_form}`}>Placeholder</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Placeholder"
                                        name="Placeholder"

                                        required
                                    />
                                </Form.Group>
                            </div>
                        </Col>
                        <Col md={6} className="mb-5">
                            <div className="pe-3">
                                <Form.Group controlId="Placeholder">
                                    <Form.Label className={`${nunito.className} ${styles.font_form}`}>Placeholder</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Placeholder"
                                        name="Placeholder"

                                        required
                                    />
                                </Form.Group>
                            </div>
                        </Col>
                        <Col md={6} className="mb-5">
                            <div className="pe-3">
                                <Form.Group controlId="Placeholder">
                                    <Form.Label className={`${nunito.className} ${styles.font_form}`}>Placeholder</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Placeholder"
                                        name="Placeholder"

                                        required
                                    />
                                </Form.Group>
                            </div>
                        </Col>

                    </Row>

                </Form>
                <div className="d-flex justify-content-around">
                    <Button variant="secondary" onClick={backButton}>Back</Button>
                    <Button variant="secondary" >Save & Next</Button>
                </div>
                <div className="my-4 p-4"></div>
            </Card>
        </Card>
    )
}