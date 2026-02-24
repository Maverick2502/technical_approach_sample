import { useNavigate } from "react-router";

import { Button } from "@shared/ui/button";

const NotFoundError = () => {
  const navigate = useNavigate();

  return (
    <div className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <h1 className="text-[7rem] font-bold leading-tight">404</h1>
        <span className="text-2xl font-bold">Страница не найдена!</span>
        <p className="text-center text-muted-foreground">
          К сожалению, запрашиваемая страница <br />
          не существует.
        </p>
        <div className="mt-6 flex gap-4">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Вернуться назад
          </Button>
          <Button onClick={() => navigate({ pathname: "/" })}>Вернуться домой</Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundError;
