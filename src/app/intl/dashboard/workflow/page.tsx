"use client";
import { Card, Form, Button, Container, Row, Col } from "react-bootstrap";
import styles from "./page.module.css";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import { ProgressBar } from "react-bootstrap";
import { nunito } from "@/app/fonts";
import CircularProgression from "../../_components/CircularProgression";

import { useRouter } from 'next/navigation'
import Progressbar from "../../_components/progressbar/progressbar";

export default function WorkMode() {

    let progressValue = Progressbar(1);
    const router = useRouter()
    const handleSubmit = (e: any) => {
        e.preventDefault();
        router.push('/intl/dashboard/workflow/sevisinformation');
    };
    const backButton = () => {
        router.back();
      }
 
  return (
    <>
      <div
        style={{ backgroundColor: "#EEE" }}
        className="d-flex d-sm-none align-items-center px-3 py-2 justify-content-between w-100"
      >
        <CircularProgression />
        <div>
          <h1 className={`${nunito.className} ${styles.section__title} text-end`}>Personal Information</h1>
          <h1 className={`${styles.section__subtitle} text-end`}>
            Next: Passport & SEVIS Information
          </h1>
        </div>
      </div>
      <Card border="light" className={`${styles.card1} mx-sm-4 mb-sm-4 h-100`}>
        <div className="d-none d-sm-block w-100">
          <BreadcrumbNav />
          <div className="w-100">
            <div className={`${styles.innerTitle} pb-2`}>Workflow Title</div>
            <div className={`${styles.innerSubtitle} mb-2 pb-2`}>Subtext</div>
            <ProgressBar now={progressValue} className={styles.progress_bar}/>
          </div>
        </div>
        <Card border="light" className="p-sm-4 my-sm-4 w-100 h-100">
          <div className="mb-5 d-none d-sm-block">
            <div className={`${nunito.className} ${styles.innerTitle} pb-2`}>
              Section Title
            </div>
            <div className={`${styles.innerSubtitle} pb-2`}>Subtext</div>
          </div>
         
                <Form onSubmit={handleSubmit}>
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
                          <Button variant="secondary" onClick={handleSubmit}>Save & Next</Button>
          </div>
                <div className="my-4 p-4"></div>
            </Card>

        </Card>
     
    </>
  );
}
