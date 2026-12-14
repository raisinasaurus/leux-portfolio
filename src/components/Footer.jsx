
import React from 'react';

function Footer({ data }) {

  return (
    <footer>
      © {data.year} {data.name}.
    </footer>
  );
}

export default Footer;
