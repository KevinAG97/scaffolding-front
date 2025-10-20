import React, { useState, useEffect } from "react";
import styles from "./EditarPaciente.module.scss";
import { Col, Row, Container } from "react-bootstrap";
import { Button } from "@mui/material";
import InputTextField from "../../../components/InputTextField/InputTextField";
import PatientServices from "../../../services/pacientes.service";
import { useParams, useNavigate } from "react-router-dom";
import moment from "moment";

const EditarPaciente = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // Hook para navegação
  const [form, setForm] = useState({
    paciente: "",
    endereco: "",
    cidade: "",
    profissao: "",
    telefone: "",
    data_nascimento: "",
    sexo: "",
    cor: "",
    observacoes: "",
    historico: "",
    profissao2: "",
    data_consulta: "",
    queixas: "",
    antecedentes1: "",
    situacao_social: "",
    peso: "",
    altura: "",
    aspectos: "",
    ritmo: "",
    bulhas: "",
    sopros: "",
    pressao: "",
    pulso: "",
    aparelho_respiratorio: "",
    abdomem: "",
    tireoide: "",
    hipotese_diagnostico: "",
    age: "",
    created_at: "",
  });

  useEffect(() => {
    const run = async () => {
      try {
        const response = await PatientServices.getPatientById(id);
        if (response.data) {
          setForm(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch patient data", error);
      }
    };
    run();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await PatientServices.editPatient(id, form);
      navigate(`/home`); // Navega para a página de detalhes após salvar
    } catch (error) {
      console.error("Failed to save patient data", error);
    }
  };

  return (
    <Container className={styles.formContainer}>
      <h2 className={styles.title}>Editar Paciente</h2>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Dados Pessoais</h3>
        <Row style={{ marginBottom: "20px" }}>
          <Col md={7}>
            <InputTextField
              name="paciente"
              label="Paciente"
              className={styles.inputField}
              value={form.paciente}
              onChange={handleChange}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="data_nascimento"
              label="Data de Nascimento"
              className={styles.inputField}
              value={form.data_nascimento}
              onChange={handleChange}
              type="date"
              fullWidth
            />
          </Col>
          <Col md={1}>
            <InputTextField
              name="age"
              label="Idade"
              className={styles.inputField}
              value={form.age || ""}
              onChange={handleChange}
              type="number"
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="sexo"
              label="Sexo"
              value={form.sexo || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
        </Row>
        <Row style={{ marginBottom: "20px" }}>
          <Col md={2}>
            <InputTextField
              name="cor"
              label="Cor"
              value={form.cor || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="peso"
              label="Peso"
              value={form.peso || ""}
              onChange={handleChange}
              InputProps={{
                endAdornment: <div style={{ color: "#a4785c" }}>kg</div>,
              }}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="altura"
              label="Altura"
              value={form.altura || ""}
              onChange={handleChange}
              InputProps={{
                endAdornment: <div style={{ color: "#a4785c" }}>cm</div>,
              }}
              fullWidth
            />
          </Col>
          <Col md={3}>
            <InputTextField
              name="situacao_social"
              label="Situação Social"
              value={form.situacao_social || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={3}>
            <InputTextField
              name="profissao"
              label="Profissão"
              value={form.profissao || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
        </Row>
        <Row style={{ marginBottom: "20px" }}>
          <Col md={2}>
            <InputTextField
              name="ritmo"
              label="Ritmo"
              value={form.ritmo || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="bulhas"
              label="Bulhas"
              value={form.bulhas || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="sopros"
              label="Sopros"
              value={form.sopros || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="pressao"
              label="Pressão"
              value={form.pressao || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="pulso"
              label="Pulso"
              value={form.pulso || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="aparelho_respiratorio"
              label="Aparelho Respiratório"
              value={form.aparelho_respiratorio || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
        </Row>
        <Row>
          <Col md={4}>
            <InputTextField
              name="abdomem"
              label="Abdomem"
              value={form.abdomem || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={4}>
            <InputTextField
              name="tireoide"
              label="Tireóide"
              value={form.tireoide || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={4}>
            <InputTextField
              name="aspectos"
              label="Aspectos"
              value={form.aspectos || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
        </Row>
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Contato</h3>
        <Row style={{ marginBottom: "20px" }}>
          <Col md={6}>
            <InputTextField
              name="endereco"
              label="Endereço"
              value={form.endereco || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={4}>
            <InputTextField
              name="cidade"
              label="Cidade"
              value={form.cidade || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={2}>
            <InputTextField
              name="telefone"
              label="Telefone"
              value={form.telefone || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
        </Row>
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Antecedentes</h3>
        <InputTextField
          name="antecedentes1"
          value={form.antecedentes1 || ""}
          onChange={handleChange}
          className={styles.inputField}
          fullWidth
          multiline
          rows={15}
        />
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Queixas</h3>
        <InputTextField
          name="queixas"
          value={form.queixas || ""}
          onChange={handleChange}
          className={styles.inputField}
          fullWidth
          multiline
          rows={15}
        />
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Histórico</h3>
        <InputTextField
          name="historico"
          value={form.historico || ""}
          onChange={handleChange}
          className={styles.inputField}
          fullWidth
          multiline
          rows={15}
        />
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Hipótese Diagnóstico</h3>
        <InputTextField
          name="hipotese_diagnostico"
          value={form.hipotese_diagnostico || ""}
          onChange={handleChange}
          className={styles.inputField}
          fullWidth
          multiline
          rows={15}
        />
      </div>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Consulta</h3>
        <Row style={{ display: "flex", gap: "20px" }}>
          <Col md={4}>
            <InputTextField
              name="data_consulta"
              label="Data Consulta"
              value={moment(form.data_consulta).format("DD/MM/YYYY") || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
            />
          </Col>
          <Col md={9}>
            <InputTextField
              name="observacoes"
              label="Observações"
              value={form.observacoes || ""}
              onChange={handleChange}
              className={styles.inputField}
              fullWidth
              multiline
              rows={5}
            />
          </Col>
        </Row>
      </div>
      <div className={styles.buttonContainer}>
        <Button
          variant="contained"
          className={styles.btnVoltar}
          onClick={() => navigate(-1)}
        >
          Voltar
        </Button>
        <Button variant="contained" color="success" onClick={handleSave}>
          Salvar
        </Button>
      </div>
    </Container>
  );
};

export default EditarPaciente;
