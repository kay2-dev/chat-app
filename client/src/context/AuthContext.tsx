import { createContext, useContext, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthService } from "../features/auth/services/auth.service";
import { TokenService } from "../lib/token";
import type { LoginResponseType, RegisteresponseType, User } from "../features/auth/types";
import { useNavigate } from "react-router-dom";
import type { TLoginValues, TRegisterValues } from "../lib/zod.schema";


//

type TAuthContext = {
    login: (payload: TLoginValues) => Promise<LoginResponseType>,
    register: (payload: TRegisterValues) => Promise<RegisteresponseType>
    logOut: () => Promise<void>,
    revalidate:()=>Promise<void>
    isLoading: boolean,
    isAuthnticated:boolean
}

const authContext = createContext<TAuthContext | undefined>(undefined);

interface IAuthProvider {
	children: React.ReactNode;
}

export const AuthProvider = ({ children }: IAuthProvider) => {
    const qc = useQueryClient()
    const [ user, setUser ] = useState<User | null>(null)
    const navigate = useNavigate()


    const { isLoading, refetch} = useQuery({
        queryKey: [ 'me' ],
        queryFn: AuthService.me,
        enabled: !!TokenService.getAccessToken(),
        retry: false,
        select (data) {
            setUser(data)
            qc.setQueryData(['me'], data)
        },
    },
    )
    
	const loginMutation = useMutation({
		mutationFn: AuthService.login,
        onSuccess: data => {
            console.log(data)
            TokenService.setAccessToken(data.accessToken);
            setUser(data.user)
		}
    });
    
    const registerMutation = useMutation({
        mutationFn: AuthService.register,
        onSuccess: () => {
            navigate('/login')
        }
    })

    const logOut = async () => {
        try {
            await AuthService.logout()
        } catch (error) {
            
        } finally
        {
            TokenService.clearAccessToken()
            setUser(null)
            qc.clear()
        }
    }

    useEffect(() => {
     const onLogout = () => {
        TokenService.clearAccessToken();
        setUser(null);
        try {
            qc.clear();
        } catch {}
    };
    window.addEventListener("auth:logout", onLogout);
    return () => window.removeEventListener("auth:logout", onLogout);
    }, [qc])

    const value:TAuthContext = {
        login: (payload: TLoginValues) => loginMutation.mutateAsync(payload),
        register: (payload: TRegisterValues) => registerMutation.mutateAsync(payload),
        logOut,
        revalidate: async () => {
            await refetch()
        },
        isLoading: isLoading || loginMutation.isPending || registerMutation.isPending,
        isAuthnticated:!!user
    } 

	return (
		<authContext.Provider value={value}>
			{children}
		</authContext.Provider>
	);
};

export const useAuth = () => {
	const context = useContext(authContext);
	if (!context) throw new Error("useAuth must be used within AuthProvider");
	return context;
};
