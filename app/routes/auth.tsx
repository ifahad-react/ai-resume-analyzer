import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter"

export const meta = ()=>([
    { title: "Resumind | Auth" },
    { name: "description", content: "Log into your account" },
])

const auth = () => {
    const { isLoading, auth, error, clearError } = usePuterStore();
    const location = useLocation();
    const next = location.search.split('next=')[1];
    const navigate = useNavigate();

    useEffect(() => {
        if (auth.isAuthenticated) navigate(next || '/');
    }, [auth.isAuthenticated, next])

  return (
   <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center">
    <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-10 ">
            <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-3xl font-bold text-center">Welcome</h1>
            <h2>Log In to Continue Your Job Journey</h2>
            </div>
            <div>
                {isLoading ? (
                    <button className="auth-button animate-pulse">
                        Signing you in...
                    </button>
                ) : (
                    <>
                        {auth.isAuthenticated ? (
                            <button className="auth-button" onClick={auth.signOut}>
                                <p>Log Out</p>
                            </button>
                        ) : (
                           <button
                                className="auth-button"
                                onClick={() => {
                                    clearError();
                                    auth.signIn();
                                }}
                            >
                                <p>Log in</p>
                            </button>
                        )}
                    </>
                )}
            </div>
            {!auth.isAuthenticated && (
                <div className="flex flex-col gap-2 text-center max-w-xs">
                    <p className="text-sm text-gray-500">
                        Sign-in opens a Puter window. If nothing opens, allow pop-ups for this site and try again.
                    </p>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                </div>
            )}
        </section>
    </div>
   </main>
  )
}

export default auth