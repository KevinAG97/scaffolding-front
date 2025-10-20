import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import moment from "moment";
import InputTextField from "../../../components/InputTextField/InputTextField";
import styles from "./ListagemPacientes.module.scss";
import { FaRegTrashAlt as DeleteIcon } from "react-icons/fa";
import PatientServices from "../../../services/pacientes.service";
import Paginator from "../../../components/Paginator/Paginator";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

const columns = [
  { id: "paciente", label: "Paciente", width: 170, align: "left" },
  { id: "age", label: "Idade", width: 30, align: "center" },
  {
    id: "data_consulta",
    label: "Última consulta",
    width: 170,
    align: "center",
    format: (value) => moment(value).format("DD/MM/YYYY"),
  },
  {
    id: "actions",
    label: "Ações",
    width: 50,
    align: "center",
  },
];

const ListagemPacientes = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [open, setOpen] = useState({ open: false, id: null, name: " " });

  useEffect(() => {
    const run = async () => {
      if (search !== "") {
        if (search.length >= 3) {
          const response = await PatientServices.getPatientByName(search);
          setRows(response.data.results);
          setTotalPages(response.data.count);
          setCurrentPage(1);
          setTotalPages(0);
        }
      } else {
        const response = await PatientServices.getAllPatients(currentPage);
        setRows(response.data.results);
        setTotalPages(response.data.count);
      }
    };
    run();
  }, [currentPage, search]);

  const handleCellClick = (id) => {
    navigate(`/editar/${id}`);
  };

  const handleDelete = async (id) => {
    try {
      const response = await PatientServices.deletePatient(id);
      if (response) {
        window.location.reload();
      }
    } catch (error) {}
  };

  return (
    <div className={styles.conteudo}>
      <InputTextField
        label="Nome do Paciente"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        textAdorn="search"
      />
      <Paper sx={{ overflow: "hidden", boxShadow: "none" }}>
        <TableContainer className={styles.tableContainer}>
          <Table
            stickyHeader
            aria-label="sticky table"
            className={styles.table}
          >
            <TableHead className={styles.tableHead}>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
                    className={styles.tableCellHeader}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => {
                return (
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={row.id}
                    className={styles.tableRow}
                  >
                    {columns.map((column) => {
                      const value = row[column.id];

                      return column.id === "actions" ? (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          className={styles.noHover}
                        >
                          <div className={styles.buttonCell}>
                            <DeleteIcon
                              onClick={() =>
                                setOpen({
                                  open: true,
                                  id: row.id,
                                  name: row.paciente,
                                })
                              }
                            />
                          </div>
                        </TableCell>
                      ) : (
                        <TableCell
                          key={column.id}
                          align={column.align}
                          className={styles.tableCell}
                          onClick={() => handleCellClick(row.id)}
                        >
                          {column.id === "age"
                            ? value === null
                              ? ""
                              : value === 1
                              ? `${value} ano`
                              : `${value} anos`
                            : column.format
                            ? column.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Modal
          open={open.open}
          onClose={() =>
            setOpen({
              open: false,
              id: null,
              name: "",
            })
          }
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style} className={styles.modalBox}>
            <Typography id="modal-modal-description" sx={{ mt: 2 }}>
              Tem certeza que deseja excluir o paciente <br></br>
              {open.name}?
            </Typography>
            <Button
              variant="contained"
              color="error"
              onClick={() => handleDelete(open.id)}
            >
              Excluir
            </Button>
          </Box>
        </Modal>
        <Paginator
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </Paper>
    </div>
  );
};

export default ListagemPacientes;
