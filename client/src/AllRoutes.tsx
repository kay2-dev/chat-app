import { Routes, Route } from "react-router-dom";
import { LoginPage, RegisterPage } from "./features/auth/exports";
import { path } from "./shared/constants/paths.constant";

export const AllRoutes = () => {
	return (
		<Routes>
			<Route path={path.auth.login} element={<LoginPage />} />
			<Route path={path.auth.register} element={<RegisterPage />} />
		</Routes>
	);
};
