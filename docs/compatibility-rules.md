# Direction and severity
Request compatibility requires the baseline language to be contained in the candidate language. Response and webhook compatibility require candidate containment in baseline. The engine separately checks reverse inclusion for equivalence.

SAFE means both inclusion checks succeeded. WARNING means the requested direction is proved compatible and equivalence remains unproved. BREAKING requires a root witness accepted by the source and rejected by the receiving contract. Each breaking finding identifies the rejecting AJV keyword and instance path. INCOMPLETE means a construct, remaining proof obligation or analysis limit prevents a conclusion. A missing witness alone cannot establish a pass.
