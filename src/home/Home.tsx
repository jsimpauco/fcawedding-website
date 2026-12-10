// Imports
import { ThemeProvider, CssBaseline, Container, Typography } from "@mui/material";
import { Buttons } from "../shared/buttons.tsx";
import Theme from "../shared/theme.ts";

// Creating home module
function Home() {

  return (

    <ThemeProvider theme={Theme}>
      <CssBaseline />

      <Container maxWidth={false} className={'homeContainer'}>

        <Typography variant={'h4'} className={'centerHeading'}>
          The wedding of
        </Typography>

        <Typography variant={'h1'} className={'centerHeading'}>
          Catherine & Fa'amanuia
        </Typography>

        <Typography variant={'subtitle1'} className={'date'}>
          October 2, 2027
        </Typography>

        <Buttons currentPage='home'/>

      </Container>

    </ThemeProvider>

  )

}

// Exporting function
export default Home
