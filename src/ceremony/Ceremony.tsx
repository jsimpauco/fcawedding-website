// Imports
import { ThemeProvider, CssBaseline } from "@mui/material";
import { Buttons } from "../shared/buttons.tsx";
import Theme from "../shared/theme.ts";

// Creating ceremony module
function Ceremony() {

  return (

    <ThemeProvider theme={Theme}>
      <CssBaseline />

      <h1>Ceremony</h1>

      <Buttons currentPage='ceremony' />


    </ThemeProvider>

  )

}

export default Ceremony;