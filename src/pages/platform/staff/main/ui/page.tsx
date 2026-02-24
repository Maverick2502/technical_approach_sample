import { Fragment } from "react";

import { CrudDialogs } from "./dialogs/dialogs";
import { Table } from "./table/table";

const StaffPage = () => {
  return (
    <Fragment>
      <CrudDialogs />
      <Table />
    </Fragment>
  );
};

export default StaffPage;
