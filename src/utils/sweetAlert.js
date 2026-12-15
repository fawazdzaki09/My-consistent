import Swal from "sweetalert2";

const theme = {
  buttonsStyling: false,
  reverseButtons: true,
  allowOutsideClick: false,
  heightAuto: false,
  backdrop: "rgba(36, 54, 75, 0.48)",
  showClass: {
    popup: "swal2-show",
  },
  hideClass: {
    popup: "swal2-hide",
  },
  customClass: {
    popup: "consistent-swal-popup",
    title: "consistent-swal-title",
    htmlContainer: "consistent-swal-text",
    icon: "consistent-swal-icon",
    confirmButton: "consistent-swal-confirm",
    cancelButton: "consistent-swal-cancel",
  },
};

export function confirmSweetAlert({
  title,
  text,
  icon = "question",
  confirmText,
  cancelText = "Batal",
  danger = false,
}) {
  return Swal.fire({
    ...theme,
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    customClass: {
      ...theme.customClass,
      confirmButton: danger
        ? "consistent-swal-confirm consistent-swal-danger"
        : "consistent-swal-confirm",
    },
  });
}

export function successSweetAlert({ title, text }) {
  return Swal.fire({
    ...theme,
    title,
    text,
    icon: "success",
  });
}
