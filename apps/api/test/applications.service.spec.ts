import { ApplicationsService } from "../src/applications/applications.service";

describe("ApplicationsService", () => {
  it("can be constructed", () => {
    const service = new ApplicationsService({} as never, {} as never);
    expect(service).toBeInstanceOf(ApplicationsService);
  });
});
