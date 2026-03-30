import nav01 from './module-01/nav-01'
import nav02 from './module-01/nav-02'
import nav03 from './module-01/nav-03'
import life01 from './module-02/life-01'
import life02 from './module-02/life-02'
import life03 from './module-02/life-03'
import diag01 from './module-03/diag-01'
import diag02 from './module-03/diag-02'
import diag03 from './module-03/diag-03'
import reactor01 from './module-04/reactor-01'
import reactor02 from './module-04/reactor-02'
import reactor03 from './module-04/reactor-03'
import reactor04 from './module-04/reactor-04'
import reactor05 from './module-04/reactor-05'
import comm01 from './module-05/comm-01'
import comm02 from './module-05/comm-02'
import comm03 from './module-05/comm-03'
import comm04 from './module-05/comm-04'
import core01 from './module-06/core-01'
import core02 from './module-06/core-02'
import core03 from './module-06/core-03'
import launch01 from './module-07/launch-01'
import launch02 from './module-07/launch-02'
import launch03 from './module-07/launch-03'
import type { Mission } from '../../types/mission'

export const missions: Mission[] = [
  nav01, nav02, nav03,
  life01, life02, life03,
  diag01, diag02, diag03,
  reactor01, reactor02, reactor03, reactor04, reactor05,
  comm01, comm02, comm03, comm04,
  core01, core02, core03,
  launch01, launch02, launch03,
]
