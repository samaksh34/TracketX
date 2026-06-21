import { AuthProvider } from './context/AuthContext';
import { ExpenseProvider } from './context/ExpenseContext';
import { ThemeProvider } from './context/ThemeContext';
import { AppRouter } from './router/AppRouter';
import './index.css';
import './styles/global.css';

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <ExpenseProvider>
                    <AppRouter />
                </ExpenseProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
