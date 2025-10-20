import React, { useState } from "react";
import { Button } from "@mui/material";
import styles from "./CadastroPaciente.module.scss";
import InputTextField from "../../../components/InputTextField/InputTextField";
import PatientServices from "../../../services/pacientes.service";

const formatPhoneNumber = (value) => {
  const cleaned = ("" + value).replace(/\D/g, "");
  const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return value;
};

const CadastroPaciente = () => {
  const [form, setForm] = useState({
    paciente: "",
    data_nascimento: "",
    sexo: "",
    cor: "",
    endereco: "",
    cidade: "",
    profissao: "",
    telefone: "",
  });

  const [formattedPhone, setFormattedPhone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (e) => {
    const { value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      telefone: value.replace(/\D/g, ""),
    }));
    setFormattedPhone(formatPhoneNumber(value));
  };

  const dicionario = {
    paciente: "Paciente",
    data_nascimento: "Data de Nascimento",
    sexo: "Sexo",
  };

  const validateForm = () => {
    const requiredFields = ["paciente", "data_nascimento", "sexo"];
    for (let field of requiredFields) {
      if (!form[field]) {
        setError(`O campo ${dicionario[field]} é obrigatório.`);
        return false;
      }
    }
    setError("");
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      await PatientServices.postPatient(form);
      setSuccess("Paciente cadastrado com sucesso!");
      setForm({
        paciente: "",
        data_nascimento: "",
        sexo: "",
        cor: "",
        endereco: "",
        cidade: "",
        profissao: "",
        telefone: "",
      });
      setFormattedPhone("");
    } catch (error) {
      setError("Erro ao salvar os dados. Tente novamente.");
    }
  };

  return (
    <div className={styles.conteudo}>
      <div className={styles.titulo}>
        <h2>Cadastro de Pacientes</h2>
      </div>
      <div className={styles.container_inputs}>
        <InputTextField
          name="paciente"
          label="Paciente"
          value={form.paciente}
          onChange={handleChange}
        />
        <InputTextField
          name="data_nascimento"
          label="Data de Nascimento"
          type="date"
          value={form.data_nascimento}
          onChange={handleChange}
        />
        <InputTextField
          name="sexo"
          label="Sexo"
          value={form.sexo || ""}
          onChange={handleChange}
        />
        <InputTextField
          name="cor"
          label="Cor"
          value={form.cor}
          onChange={handleChange}
        />
        <InputTextField
          name="endereco"
          label="Endereço"
          value={form.endereco}
          onChange={handleChange}
        />
        <InputTextField
          name="cidade"
          label="Cidade"
          value={form.cidade}
          onChange={handleChange}
        />
        <InputTextField
          name="profissao"
          label="Profissão"
          value={form.profissao}
          onChange={handleChange}
        />
        <InputTextField
          name="telefone"
          label="Telefone"
          value={formattedPhone}
          onChange={handlePhoneChange}
          placeholder="(XX) XXXXX-XXXX"
          variant="outlined"
          fullWidth
        />
      </div>
      <div className={styles.results}>
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}
      </div>
      <div className={styles.container_btns}>
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            setForm({
              paciente: "",
              data_nascimento: "",
              sexo: "",
              cor: "",
              endereco: "",
              cidade: "",
              profissao: "",
              telefone: "",
            });
            setFormattedPhone("");
          }}
        >
          Limpar
        </Button>
        <Button variant="contained" color="success" onClick={handleSave}>
          Salvar
        </Button>
      </div>
    </div>
  );
};

export default CadastroPaciente;
