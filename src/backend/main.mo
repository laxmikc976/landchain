import LandLib "lib/land-registry";
import LandRegistryApi "mixins/land-registry-api";
import PaymentsLib "lib/payments-and-contacts";
import PaymentsApi "mixins/payments-and-contacts-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  let state = LandLib.newState();
  let paymentsState = PaymentsLib.newState();
  include LandRegistryApi(state);
  include PaymentsApi(paymentsState, state);
};
