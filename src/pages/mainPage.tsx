/* eslint-disable @typescript-eslint/no-unused-vars */
import { Col, Container, Row } from "react-bootstrap";
import Menu from "../components/menu";
import { useCurrentPageStore } from "../store/useCurrentPageStore";
import { useCharacterStore } from "../store/useCharacterStore";
import { useEffect } from "react";
import { ExpertPathsEnum, MasterPathsEnum, NovicePathsEnum } from "../types/paths/pathsEnum";

const statsss = {
    dexterity: 4,
    intelligence: 2,
    strength: 3,
    wisdom: 4,
    perception: 5,
    speed: 7,
    initiative : 1,
}

export default function MainPage() {
    const { name, novicePath, expertPath, masterPath, level, characterStats, setName, setNovicePath, setExpertPath, setMasterPath, setLevel, setStats } = useCharacterStore();

    useEffect(() => {
        setName(`Jorjao Rei das Esquinas`);
        setNovicePath(NovicePathsEnum.WARRIOR);
        setExpertPath(ExpertPathsEnum.EXPERT2);
        setMasterPath(MasterPathsEnum.MASTER2);
        setLevel(5);
        setStats(statsss);
    }, []);


    return (
        <Container>
            <Row>
                <Col lg={3} className="text-center">
                    <Menu />
                </Col>
                <Col lg={9} className="text-start">
                    <Row>
                        <Col lg={5}>
                            <div className="mt-3">
                                <h2>{name}</h2>
                            </div>
                            <div>
                                <p>Ancestry - Background</p>
                            </div>
                            <div >
                                <p>{novicePath} - {expertPath} - {masterPath}</p>
                            </div>
                        </Col>
                        <Col lg={4}>
                            <Row>
                                <Col className="text-center">
                                    <div className="mt-5">
                                        <p>WIS: {characterStats.wisdom}</p>
                                        <p>DEX: {characterStats.dexterity}</p>
                                    </div>
                                </Col>
                                <Col className="text-center">
                                    <div className="mt-5">
                                        <p>STR: {characterStats.strength}</p>
                                        <p>INT: {characterStats.intelligence}</p>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col lg={2} className="text-center align-items-center mt-4 ">
                            level
                            <div className="outlined"><h1>{level}</h1></div>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Container>
    );
}
