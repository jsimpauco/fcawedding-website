// Imports
import { ThemeProvider, CssBaseline, Box, Container } from "@mui/material";
import { Buttons } from "../shared/buttons.tsx";
import Theme from "../shared/theme.ts";

// Creating home module
function Home() {

  return (

    <ThemeProvider theme={Theme}>
      <CssBaseline />

      <Container maxWidth={false}>

        <h2 className={'centerHeading'}>
          The wedding of
        </h2>

        <h1 className={'centerHeading'}>
          Catherine & Fa'amanuia
        </h1>

        <Box className={'date'}>
          October 2, 2027
        </Box>

        <Buttons currentPage='home'/>

      </Container>

    </ThemeProvider>

  )

}

// Exporting function
export default Home
