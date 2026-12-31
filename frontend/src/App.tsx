// Music Streaming App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ App.tsx

// ?
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import { Button } from "./components/ui/button.tsx";

/**
 *
 * @returns
 */
const App = () => {
  return (
    <>
      <header>
        <Show when="signed-out">
          <SignInButton>
            <Button>Sign In</Button>
          </SignInButton>
          <SignUpButton>
            <Button>Sign Up</Button>
          </SignUpButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
    </>
  );
};

// ?
export default App;
