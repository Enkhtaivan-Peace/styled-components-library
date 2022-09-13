import * as yup from "yup";
const userFormValidation = yup.object().shape({
  user_name: yup
    .string()
    .required("заавал оруулах ёстой.")
    .matches(/^[a-zA-Z\u3131-\uD79D ]*$/, "ийм нэр байхгүй."),
  email: yup
    .string()
    .required("заавал оруулах ёстой.")
    .matches(
      /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i,
      "имейл оруулах ёстой."
    ),
  password: yup
    .string()
    .required("заавал оруулах ёстой.")
    // .min(8, "비밀번호 공백없이 8글자의 기호 입력")
    // .max(15, "비밀번호 공백없이 15글자의 기호 입력")
    .min(8, "багадаа 8 тэмдэгт байх ёстой")
    .max(15, "ихдээ 15 тэмдэгт байх ёстой")
    .matches(/^(?=.*[0-9a-z\u3131-\uD79D])/gi, "ийм нууц үг оруулах боломжгүй"),
  passwordRepeat: yup
    .string()
    .required("заавал оуулах ёстой")
    .oneOf([yup.ref("password")], "Нууц үгнүүд хоорондоо таарахгүй байна"),
  gender: yup.string().required("заавал оуулах ёстой"),
  activePerson: yup.bool().oneOf([true], "Checkbox songooroi"),
});
export default userFormValidation;
