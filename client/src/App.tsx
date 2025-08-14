import { AllRoutes } from "./AllRoutes";
import { Appprovider } from "./AppProvider";

function App() {
	return (
		<Appprovider>
			<AllRoutes />
		</Appprovider>
	);
}

export default App;
